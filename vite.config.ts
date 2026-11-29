import { defineConfig, type HmrContext, type Plugin } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { generateDocsData } from './src/lib/server/generate-docs.ts';

function docsDataPlugin(): Plugin {
  const virtualId = 'virtual:docs-data';
  const resolvedId = '\0' + virtualId;

  return {
    name: 'docs-data',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;
      const data = await generateDocsData();
      return `export default ${JSON.stringify(data)};`;
    },
    handleHotUpdate(ctx: HmrContext) {
      if (!ctx.file.includes('/src/docs/') || !ctx.file.endsWith('.md')) return;
      const mod = ctx.server.moduleGraph.getModuleById(resolvedId);
      if (mod) ctx.server.moduleGraph.invalidateModule(mod);
    }
  };
}

export default defineConfig({
  plugins: [docsDataPlugin(), sveltekit()]
});
