import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { renderMarkdown } from './markdown.ts';
import { getCategoryDetails } from './doc-categories.ts';
import { DOCS_UI } from '../docs/i18n.ts';
import type { DocsLocale } from '../docs/i18n.ts';
import type { GeneratedData, GeneratedDoc, SearchDoc } from './docs-types.ts';

const DOCS_DIR = join(process.cwd(), 'src', 'docs');

const EDIT_BASES: Record<string, string> = {
  'es-ES': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/es-ES',
  'en-EN': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/en-EN',
  'fr-FR': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/fr-FR',
  'ru-RU': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/ru-RU',
};

function editBaseFor(lang: string): string {
  return EDIT_BASES[lang] || 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs';
}

/**
 * Parser de frontmatter tolerante: extrae `key: value` línea a línea.
 * A diferencia de un parser YAML estricto, tolera valores con «:» sueltos
 * (ej: `description: Vista de X: Y y Z`) en lugar de lanzar una excepción
 * que hacía que el frontmatter se renderizara como texto visible.
 */
function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const data: Record<string, string> = {};
  let content = raw;

  if (raw.startsWith('---')) {
    const end = raw.indexOf('\n---');
    if (end !== -1) {
      const block = raw.slice(3, end).trim();
      for (const line of block.split('\n')) {
        const m = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
        if (m) data[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
      }
      content = raw.slice(end + 4).replace(/^\s*\n/, '');
    }
  }
  return { data, content };
}

function metaFor(slug: string, rawContent: string): { title: string; description: string } {
  const { data } = parseFrontmatter(rawContent);
  const fallback = slug.split('/').pop()?.replace(/-/g, ' ') || '';
  return {
    title: data.title?.split('|')[0]?.trim() || fallback,
    description: data.description || '',
  };
}

/** Sufijo de ruta dentro del idioma, ej: 'Uso/instances' */
function wikiCategoryFor(slug: string): string {
  return slug.split('/').slice(1).join('/');
}

async function findMarkdownFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await findMarkdownFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }

  return files;
}

function excerptFromHtml(html: string): string {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.slice(0, 160) + (text.length > 160 ? '…' : '');
}

/**
 * Renderiza todos los documentos una sola vez durante el build. El Worker
 * recibe los datos ya procesados y evita ejecutar `marked`/`highlight.js`
 * en cada request, que es lo que provocaba el error 1102 de Cloudflare.
 */
export async function generateDocsData(): Promise<GeneratedData> {
  const filePaths = await findMarkdownFiles(DOCS_DIR);
  const docs: GeneratedDoc[] = [];
  const searchIndex: SearchDoc[] = [];

  for (const filePath of filePaths) {
    const slug = relative(DOCS_DIR, filePath).replace(/\\/g, '/').replace(/\.md$/, '');
    const rawContent = await readFile(filePath, 'utf8');
    const parts = slug.split('/');
    const lang = parts[0];
    const { data, content } = parseFrontmatter(rawContent);
    const category = data.category;
    const order = Number(data.order);

    if (!getCategoryDetails(category, lang)) {
      throw new Error(`Categoría inválida o ausente en ${filePath}: ${category || '(vacía)'}`);
    }
    if (!data.order?.trim() || !Number.isInteger(order) || order < 0) {
      throw new Error(`El campo order debe ser un entero positivo o cero en ${filePath}`);
    }

    const meta = metaFor(slug, rawContent);
    const labels = DOCS_UI[lang as DocsLocale]?.markdown;
    const { html, headings } = renderMarkdown(content, {
      editBase: editBaseFor(lang),
      filePath: wikiCategoryFor(slug) + '.md',
      labels,
    });

    docs.push({
      slug,
      lang,
      category,
      order,
      title: meta.title,
      description: meta.description,
      html,
      headings,
      wikiTitle: meta.title,
      wikiCategory: wikiCategoryFor(slug),
      editBase: editBaseFor(lang),
    });

    searchIndex.push({
      slug,
      lang,
      category: getCategoryDetails(category, lang)?.label || category,
      title: meta.title,
      description: meta.description,
      excerpt: excerptFromHtml(html),
    });
  }

  docs.sort((a, b) => a.slug.localeCompare(b.slug));
  searchIndex.sort((a, b) => a.slug.localeCompare(b.slug));

  return { docs, searchIndex };
}
