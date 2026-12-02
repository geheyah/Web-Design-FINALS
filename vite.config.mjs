import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite builds the React app in the client folder and sends data requests to the Node server
export default defineConfig({
  root: 'client',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
