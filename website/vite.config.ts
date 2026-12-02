import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Two pages, one build:
//   /         -> public site   (index.html)
//   /admin/   -> back-office   (admin/index.html)
// Served from the domain root by Firebase Hosting. BASE_PATH is a leftover override (GitHub Pages era).
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000, // firebase SDK is big; fine for this site
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
      },
    },
  },
});
