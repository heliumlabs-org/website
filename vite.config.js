import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        legalNotice: resolve(import.meta.dirname, 'legal-notice.html'),
        findings: resolve(import.meta.dirname, 'findings/index.html'),
      },
    },
  },
});
