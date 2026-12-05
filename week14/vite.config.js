import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/web-programming/week14/dist/',
  build: { rollupOptions: { input: 'index.html' } },
});
