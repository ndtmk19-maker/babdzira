import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        // Inspired by REA bundle analysis of Kemen-Coffee: isolate heavy 3D engine
        // so the initial HTML shell, fonts, hero & digital menu paint immediately.
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-engine';
          if (id.includes('node_modules/gsap')) return 'gsap-motion';
          if (id.includes('node_modules/lenis')) return 'lenis-scroll';
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'react-vendor';
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
