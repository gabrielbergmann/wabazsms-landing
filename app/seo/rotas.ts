// Lista única de páginas publicadas (spec 001, ADR-001): alimenta routes.ts, prerender e sitemap.
// `atualizadoEm` vira o <lastmod> do sitemap: troque a data quando o conteúdo da página mudar.
export const paginasPublicadas = [
  { caminho: '/', arquivo: 'routes/inicio.tsx', atualizadoEm: '2026-12-16' },
  { caminho: '/como-funciona', arquivo: 'routes/como-funciona.tsx', atualizadoEm: '2026-12-16' },
  { caminho: '/precos', arquivo: 'routes/precos.tsx', atualizadoEm: '2026-12-16' },
  {
    caminho: '/perguntas-frequentes',
    arquivo: 'routes/perguntas-frequentes.tsx',
    atualizadoEm: '2026-12-16',
  },
  { caminho: '/termos', arquivo: 'routes/termos.tsx', atualizadoEm: '2026-12-15' },
  { caminho: '/privacidade', arquivo: 'routes/privacidade.tsx', atualizadoEm: '2026-12-15' },
] as const;

export type CaminhoPublicado = (typeof paginasPublicadas)[number]['caminho'];

export const caminhoNaoEncontrada = '/404';

export const rotasDeRecurso = [
  { caminho: '/sitemap.xml', arquivo: 'routes/sitemap.ts' },
  { caminho: '/robots.txt', arquivo: 'routes/robots.ts' },
] as const;

export const caminhosPreRenderizados: readonly string[] = [
  ...paginasPublicadas.map((pagina) => pagina.caminho),
  caminhoNaoEncontrada,
  ...rotasDeRecurso.map((rota) => rota.caminho),
];
