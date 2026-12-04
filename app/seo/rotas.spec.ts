import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { RouteConfigEntry } from '@react-router/dev/routes';
import { describe, expect, it } from 'vitest';
import rotas from '../routes';
import {
  caminhoNaoEncontrada,
  caminhosPreRenderizados,
  paginasPublicadas,
  rotasDeRecurso,
} from './rotas';

function achatar(entradas: readonly RouteConfigEntry[]): RouteConfigEntry[] {
  return entradas.flatMap((entrada) => [entrada, ...achatar(entrada.children ?? [])]);
}

const entradas = achatar(rotas);
const caminhoDaEntrada = (entrada: RouteConfigEntry) =>
  entrada.index ? '/' : `/${entrada.path ?? ''}`;

describe('lista única de rotas', () => {
  it('declara em routes.ts cada página publicada, a 404 e as rotas de recurso', () => {
    const caminhos = entradas
      .filter((e) => e.index === true || e.path !== undefined)
      .map(caminhoDaEntrada);
    for (const pagina of paginasPublicadas) expect(caminhos).toContain(pagina.caminho);
    expect(caminhos).toContain(caminhoNaoEncontrada);
    for (const rota of rotasDeRecurso) expect(caminhos).toContain(rota.caminho);
  });

  it('aponta para módulos que existem', () => {
    for (const entrada of entradas) {
      expect(existsSync(join(process.cwd(), 'app', entrada.file)), entrada.file).toBe(true);
    }
  });

  it('pré-renderiza páginas, 404, sitemap e robots, sem caminho dinâmico', () => {
    expect(caminhosPreRenderizados).toEqual([
      '/',
      '/como-funciona',
      '/niveis',
      '/perguntas-frequentes',
      '/termos',
      '/privacidade',
      '/404',
      '/sitemap.xml',
      '/robots.txt',
    ]);
  });
});
