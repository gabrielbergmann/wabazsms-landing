---
name: react-router-prerender
description: >-
  React Router 8 em modo framework com ssr false e prerender no wabazsms-landing: rotas
  em app/routes.ts, react-router.config.ts, meta por rota (título, descrição, canônica,
  Open Graph, JSON-LD), loader em tempo de build, sitemap e robots como rotas de recurso
  pré-renderizadas e conferência do HTML gerado. Use ao criar ou alterar página do site,
  rota, metadados de SEO, sitemap, robots, configuração de pré-renderização ou build.
  Não use para o app SPA (skill react-router do wabazsms-app) nem para textos comerciais
  (vêm do PRD).
---

# React Router com pré-renderização (site comercial)

## Visão geral

O site é estático: `react-router build` gera um HTML por rota em `build/client`
(RF-SITE-01), servido por nginx. Versão conferida em 02/12/2026: `react-router` e
`@react-router/dev` 8.5.3 (Node 22.22+, React 19.2.7+, Vite 7 ou 8).

## Regras (faça)

- Configure `ssr: false` com `prerender` usando `getStaticPaths()` mais as rotas de
  recurso (que não são caminhos de página).

  ```ts
  // react-router.config.ts
  import type { Config } from '@react-router/dev/config';
  export default {
    ssr: false,
    async prerender({ getStaticPaths }) {
      return [...getStaticPaths(), '/sitemap.xml', '/robots.txt'];
    },
  } satisfies Config;
  ```

- Declare rotas em `app/routes.ts` com `index`, `route` e `layout` de
  `@react-router/dev/routes`; inclua uma rota `404` (página pré-renderizada que o nginx
  devolve com status 404) e uma `*` para navegação no cliente.
- Toda rota de página exporta `meta` montado por `montarMeta()` (título, descrição,
  `<link rel="canonical">` via `tagName: 'link'`, `og:*`) e, quando couber, JSON-LD com
  `'script:ld+json'`. O array da rota mais profunda **substitui** o do pai inteiro.

  ```ts
  export const meta: Route.MetaFunction = () => [
    ...montarMeta({ titulo: 'Preços | WabazSMS', descricao: '…do PRD…', caminho: '/precos' }),
    { 'script:ld+json': { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Preços' } },
  ];
  ```

- Use `loader` só para conteúdo disponível **no build** (arquivo local); ele roda em
  Node durante a pré-renderização. Dado que muda depois do build exige `clientLoader`.
- Gere `sitemap.xml` e `robots.txt` como rotas de recurso (módulo sem `default`, com
  `loader` que devolve `new Response(...)` com o `Content-Type` certo) e mantenha a lista
  do sitemap alinhada ao `routes.ts` com um teste.
- Use `window`, `document` e o Google Analytics só em `useEffect` (e só após o
  consentimento — skill `analytics-consentimento`).
- Depois de mudar rota, metadados ou build, rode `pnpm build` e confira que cada rota
  gerou `build/client/<rota>/index.html` com `<title>`, descrição e canônica, e que
  `build/client/sitemap.xml` existe (o nome desse arquivo não está descrito na
  documentação; confira no build).

## Anti-padrões (não faça)

- Exportar `action` ou `headers` em rota (o build falha com `ssr: false`).
- `meta` parcial que esquece descrição ou canônica.

  ```ts
  // errado: apaga a descrição e a canônica herdadas do pai
  export const meta = () => [{ title: 'Preços' }];
  ```

- Buscar dado de API em tempo de execução no render da página (não há servidor; o SEO
  sai sem o conteúdo).
- Rota pai pré-renderizada só com `loader` e filhos fora do `prerender` (o build falha).
- Inventar preço, número, depoimento ou domínio: use `[NECESSITA CLARIFICAÇÃO]` e
  pergunte.
- Importar de `react-router-dom` (removido na v8) ou usar exemplos com `future.v8_*`.

## Referências

- Guia: `../wabazsms-docs/guias/tecnologias/react-router.md` (parte B)
- PRD: `../wabazsms-docs/prd.md` (Site comercial — RF-SITE-01 a RF-SITE-03)
- Skills relacionadas: `.agents/skills/seo/`, `.agents/skills/analytics-consentimento/`,
  `.agents/skills/tecnologias/vite/`, `.agents/skills/tecnologias/docker/`,
  `.agents/skills/arquitetura/`
