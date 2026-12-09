import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const appPage = (name) => fileURLToPath(new URL(`./app/${name}.html`, import.meta.url));

export default defineConfig(({ command }) => ({
  root: 'app',
  base: command === 'build' ? '/web-programming/week11/' : '/',
  plugins: [react()],
  server: {
    // Both entries import the portfolio's shared diary styles and fonts from ../assets.
    fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        index: appPage('index'),
        coursework: appPage('coursework'),
        directory: appPage('directory'),
        products: appPage('products'),
        courses: appPage('courses'),
        practice: appPage('practice'),
        gallery: appPage('gallery'),
        examples: appPage('examples'),
      },
    },
  },
}));
