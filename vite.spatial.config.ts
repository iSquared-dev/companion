import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  root: path.resolve(__dirname, 'spatial-panel'),
  publicDir: false,
  base: './',
  resolve: {
    alias: {
      '@companion-fonts': path.resolve(__dirname, 'assets/fonts'),
    },
  },
  plugins: [react()],
  build: {
    outDir: path.resolve(__dirname, 'dist-spatial-panel'),
    emptyOutDir: true,
    assetsInlineLimit: 0,
    modulePreload: false,
  },
});
