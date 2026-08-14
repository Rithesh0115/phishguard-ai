import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type BuildOptions } from 'vite';

const buildOptions: BuildOptions = {
  outDir: 'dist',
  sourcemap: false,
  minify: 'esbuild',
  chunkSizeWarningLimit: 600,
  rollupOptions: {
    output: {
      manualChunks: {
        vendor: ['react', 'react-dom'],
        icons: ['lucide-react'],
      },
    },
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  build: buildOptions,
});

