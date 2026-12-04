import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Configuração própria dos testes (spec 001, ADR-010): o plugin reactRouter() fica só no build.
export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./app/testes/configurar-testes.ts'],
    include: ['app/**/*.spec.{ts,tsx}', 'scripts/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      include: ['app/**/*.{ts,tsx}', 'scripts/**/*.ts'],
      exclude: [
        'app/**/*.spec.{ts,tsx}',
        'app/testes/**',
        'app/root.tsx',
        'app/routes.ts',
        'app/conteudo/**',
        'app/**/*.d.ts',
        'scripts/pos-build.ts',
      ],
      reporter: ['text-summary', 'text'],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
