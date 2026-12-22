import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// SPA fallback so /for-brands and /for-creators both serve index.html in dev/preview.
const spaFallback = {
  name: 'spa-fallback',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url.startsWith('/for-')) req.url = '/index.html';
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url.startsWith('/for-')) req.url = '/index.html';
      next();
    });
  },
};

export default defineConfig({ plugins: [react(), spaFallback] });
