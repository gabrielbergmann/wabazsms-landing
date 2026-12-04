// Lista única de páginas publicadas (spec 001, ADR-001): alimenta routes.ts, prerender e sitemap.
export const paginasPublicadas = [
  { caminho: '/', arquivo: 'routes/inicio.tsx' },
  { caminho: '/como-funciona', arquivo: 'routes/como-funciona.tsx' },
  { caminho: '/niveis', arquivo: 'routes/niveis.tsx' },
  { caminho: '/perguntas-frequentes', arquivo: 'routes/perguntas-frequentes.tsx' },
  { caminho: '/termos', arquivo: 'routes/termos.tsx' },
  { caminho: '/privacidade', arquivo: 'routes/privacidade.tsx' },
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
