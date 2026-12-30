import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path configured for GitHub Pages repository subpath (/avish-portfolio/).
// Override via VITE_BASE_PATH="/" for root deployments if needed.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH ?? '/avish-portfolio/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['gsap', 'lenis'],
        },
      },
    },
  },
});
