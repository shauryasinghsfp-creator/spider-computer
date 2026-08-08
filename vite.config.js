import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build portable for GitHub Pages (any sub-path)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2018',
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
