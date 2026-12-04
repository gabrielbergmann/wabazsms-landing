import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { previaComoNginx } from './scripts/previa-como-nginx.ts';

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), previaComoNginx()],
  resolve: { tsconfigPaths: true },
  server: { port: 5181, strictPort: true },
  preview: { port: 4181, strictPort: true },
  build: { sourcemap: false },
});
