import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    esbuildOptions: {
      // Autorise la syntaxe JSX dans les fichiers .js
      loader: {
        '.js': 'jsx',
      },
    },
  },
  server: {
    port: 5175,
    strictPort: true, // Évite de changer de port si le 5175 est déjà pris
  }
});
