import { DOC_CATEGORIES, getCategoryDetails } from './doc-categories.ts';
import type { GeneratedDoc, Heading, SearchDoc } from './docs-types.ts';
import data from 'virtual:docs-data';

export type { Heading, SearchDoc } from './docs-types.ts';

export interface DocNode {
  label: string;
  category?: string;
  description?: string;
  slug?: string;
  children?: DocNode[];
  code?: string;
  editBase?: string;
}

export interface DocMeta {
  title: string;
  description: string;
  lang: string;
  category: string;
  slug: string;
  content: string;
  headings: Heading[];
  wikiTitle: string;
  wikiCategory: string;
  editBase: string;
}

const docsCache: GeneratedDoc[] = data.docs;
const searchIndex: SearchDoc[] = data.searchIndex;
const docsBySlug = new Map(docsCache.map(doc => [doc.slug, doc]));

function langName(lang: string): string {
  const map: Record<string, string> = {
    'es-ES': 'Español',
    'en-EN': 'English',
    'fr-FR': 'Français',
    'ru-RU': 'Русский',
  };
  return map[lang] || lang;
}

export function catDisplay(name: string, lang: string): string {
  const category = getCategoryDetails(name, lang);
  if (category) return category.label;
  // Nombres anteriores, usados solo en las páginas de transición.
  const map: Record<string, string> = {
    'Comenzando': 'Comenzando',
    'Pour-commencer': 'Pour commencer',
    'Getting-Started': 'Getting Started',
    'Uso': 'Uso',
    'Usage': 'Usage',
    'Utilisation': 'Utilisation',
    'guias': 'Guías',
    'guides': 'Guides',
    'Avanzado': 'Avanzado',
    'Avance': 'Avancé',
    'Advanced': 'Advanced',
    'Legal': 'Legal',
    'Clientes': 'Clientes',
    'Clients': 'Clients',
  };
  return map[name] || name;
}

export function getDocTree(): DocNode[] {
  const langOrder = ['es-ES', 'en-EN', 'fr-FR', 'ru-RU'];

  const langs = [...new Set(docsCache.map(d => d.lang))];
  langs.sort((a, b) => {
    const pa = langOrder.indexOf(a);
    const pb = langOrder.indexOf(b);
    return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
  });

  const tree: DocNode[] = [];

  for (const lang of langs) {
    const langNode: DocNode = { label: langName(lang), code: lang, children: [], editBase: editBaseFor(lang) };
    for (const cat of getCategories(lang)) {
      langNode.children!.push({
        label: cat.label,
        category: cat.name,
        description: cat.description,
        children: getCategoryPages(cat.name, lang).map(p => ({ label: p.title, slug: p.slug }))
      });
    }
    tree.push(langNode);
  }
  return tree;
}

const EDIT_BASES: Record<string, string> = {
  'es-ES': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/es-ES',
  'en-EN': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/en-EN',
  'fr-FR': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/fr-FR',
  'ru-RU': 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs/ru-RU',
};

function editBaseFor(lang: string): string {
  return EDIT_BASES[lang] || 'https://github.com/CubicLauncherDevs/dev.cubiclauncher.org/edit/main/src/docs';
}

export function getDoc(slug: string): DocMeta | null {
  const doc = docsBySlug.get(slug);
  if (!doc) return null;
  return {
    lang: doc.lang,
    category: doc.category,
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    headings: doc.headings,
    content: doc.html,
    wikiTitle: doc.wikiTitle,
    wikiCategory: doc.wikiCategory,
    editBase: doc.editBase,
  };
}

function pageFor(doc: GeneratedDoc) {
  return {
    title: doc.title,
    description: doc.description,
    slug: doc.slug,
    category: doc.category,
    categoryLabel: catDisplay(doc.category, doc.lang)
  };
}

export function getCategories(lang: string) {
  return DOC_CATEGORIES.map(category => ({
    ...getCategoryDetails(category.id, lang)!,
    count: docsCache.filter(d => d.lang === lang && d.category === category.id).length
  })).filter(category => category.count > 0);
}

/** Orden editorial dentro de cada tema; las rutas de los documentos son independientes. */
export function getCategoryPages(category: string, lang: string) {
  return docsCache
    .filter(d => d.lang === lang && d.category === category)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, lang.split('-')[0]))
    .map(pageFor);
}

/** Índice alfabético completo, independiente del orden de lectura de las categorías. */
export function getAllPages(lang: string) {
  return docsCache
    .filter(d => d.lang === lang)
    .map(pageFor)
    .sort((a, b) => a.title.localeCompare(b.title, lang.split('-')[0]));
}

export function getSearchIndex(): SearchDoc[] {
  return searchIndex;
}
