---
name: vite
description: >-
  Vite 8 no wabazsms-landing como motor do React Router em modo framework com
  pré-renderização: vite.config.ts com reactRouter() e Tailwind, react-router.config.ts
  com ssr false e prerender, saída estática em build/client, código que roda no Node
  durante o build, variáveis VITE_ públicas e conferência do HTML gerado. Use ao mexer
  em vite.config.ts, react-router.config.ts, .env, import.meta.env, alias, build,
  lista de páginas pré-renderizadas ou erro de "window is not defined". Palavras-gatilho:
  vite, build, prerender, pré-renderização, ssr false, build/client, VITE_, alias,
  window, document. Não use para metadados e SEO (seo) nem para rotas e loaders em
  detalhe (react-router-prerender).
---

# Vite no wabazsms-landing

## Visão geral

O site é HTML pré-renderizado no build (RF-SITE-01): o plugin `reactRouter()` roda
sobre o Vite 8, renderiza cada rota no Node e grava os arquivos em `build/client/`.
Não há servidor em produção, só arquivos estáticos. Esta skill evita os dois erros
típicos: página que não sai como HTML e código de navegador rodando no build.

## Regras (faça)

- **`vite.config.ts` como o modelo oficial do React Router**: Tailwind e
  `reactRouter()`; o `@vitejs/plugin-react` não entra (o modelo oficial não o usa).

  ```ts
  // vite.config.ts
  import { reactRouter } from '@react-router/dev/vite';
  import tailwindcss from '@tailwindcss/vite';
  import { defineConfig } from 'vite';

  export default defineConfig({
    plugins: [tailwindcss(), reactRouter()],
    resolve: { tsconfigPaths: true }, // alias pelos "paths" do tsconfig
  });
  ```

- **Sem servidor em produção: `ssr: false` com `prerender`.** Liste as páginas
  explicitamente; a lista vem do PRD técnico (hoje em `[NECESSITA CLARIFICAÇÃO]`).

  ```ts
  // react-router.config.ts
  import type { Config } from '@react-router/dev/config';

  export default {
    ssr: false,
    prerender: ['/', '/como-funciona', '/precos'], // ilustrativo: páginas reais vêm do PRD técnico
  } satisfies Config;
  ```

  `prerender: true` pré-renderiza todas as rotas estáticas de `routes.ts`; prefira a
  lista para a página de preços não ir ao ar antes de os preços existirem.

- **`loader` só em rota pré-renderizada e roda no build.** Sem `action` e sem
  `headers` (não há servidor; o build falha). Dado que muda depois do build não pode
  vir de `loader`.

- **O componente renderiza no Node durante o build.** Nada de `window`, `document`,
  `localStorage` no corpo do componente ou no topo do módulo. Use `useEffect` ou, para
  um trecho só do navegador, `use(browser())` de `react-dom` (React 19.3), que mostra o
  `fallback` do `<Suspense>` no HTML.

  ```tsx
  useEffect(() => {
    const consentimento = lerConsentimento(); // só no navegador
    definirConsentimento(consentimento);
  }, []);
  ```

- **`VITE_*` é público e vai no HTML/JS.** Pode: ID de medição do GA4, URL do app
  para o botão "Criar conta". Nunca segredo. Tipe em `app/vite-env.d.ts` e valide num
  módulo único.

- **Depois de mudar rota, metadados ou build, confira o HTML** (constituição,
  seção 6): rode `pnpm build` e veja que cada rota da lista saiu como arquivo `.html`
  em `build/client/` com título, descrição e conteúdo no próprio HTML.

  ```bash
  pnpm build
  ls build/client            # index.html, como-funciona.html (ou pasta/index.html)...
  ```

- **Imagens e fontes importadas pelo código** ganham hash no nome e cache longo;
  arquivos de `public/` são copiados como estão (bom para `robots.txt`, favicon).

## Anti-padrões (não faça)

- Ler API do navegador durante a renderização.

  ```tsx
  // errado: quebra o build ("window is not defined")
  const largura = window.innerWidth;
  ```

- `action`, `headers` ou `loader` em rota fora da lista de `prerender`.
- `ssr: false` sem `prerender`: vira SPA e as páginas saem sem conteúdo no HTML (ruim
  para SEO).
- Buscar dado em `useEffect` para montar conteúdo comercial: o robô de busca não vê.
- Segredo em `VITE_*`; usar `vite preview` ou `react-router-serve` como servidor de
  produção (a imagem serve arquivos estáticos, ver skill `docker`).
- Acrescentar `@vitejs/plugin-react` junto do `reactRouter()`.
- Rodar `pnpm dev` sem pedido explícito.

## Referências

- Guias: `../wabazsms-docs/guias/tecnologias/vite.md`,
  `../wabazsms-docs/guias/tecnologias/react-router.md`
- Documentação: https://reactrouter.com/how-to/pre-rendering e
  https://vite.dev/guide/env-and-mode
- PRD técnico: `.spec/prd.md` (Páginas, Stack); PRD do produto: RF-SITE-01
- Constituição: `.agents/rules/AGENTS.md` (seções 4, 6, 7)
- Skills relacionadas: `tecnologias/react-router-prerender`, `tecnologias/tailwind`,
  `tecnologias/docker`, `seo`, `analytics-consentimento`
