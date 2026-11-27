import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
// @ts-ignore — düz JS modülü (seo/seo.mjs)
import { sitemap, transformHtml } from './seo/seo.mjs';

const readJson = (p: string) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));

/** content.json + photos.json'dan meta etiketleri, yapılandırılmış veri ve site haritası üretir. */
function seo(): Plugin {
  return {
    name: 'sezer-seo',
    transformIndexHtml(html) {
      return transformHtml(html, readJson('./src/data/content.json'), readJson('./src/data/photos.json'));
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(readJson('./src/data/photos.json')) });
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), seo()],
  build: {
    outDir: 'dist',
    target: 'es2020',
    assetsInlineLimit: 0,
  },
});
