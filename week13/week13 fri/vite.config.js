import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/web-programming/week13/week13%20fri/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    // main.jsx imports the portfolio's shared diary fonts from ../../assets.
    fs: { allow: ['../..'] },
  },
  build: {
    rollupOptions: {
      input: 'fri.html',
    },
  },
}));
