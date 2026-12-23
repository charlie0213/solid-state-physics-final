import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    // index.html is the original site, new/index.html the redesigned one. Both read src/data.
    rollupOptions: { input: ['index.html', 'new/index.html'] },
  },
});
