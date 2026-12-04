---
name: tailwind
description: >-
  Tailwind CSS 4 no wabazsms-landing com a mesma identidade visual do app (protótipo):
  configuração por CSS com @theme e @theme inline, tokens de cor, fonte Inter
  auto-hospedada, raio e sombra, classes só de token, sem shadcn/ui, interações com
  HTML nativo e pouco JavaScript. Use ao estilizar página ou componente do site, criar
  ou mudar token, mexer no CSS global ou na fonte. Palavras-gatilho: tailwind, classe,
  @theme, token, cor, verde, fonte Inter, raio, sombra, responsivo, estilo. Não use
  para metadados e desempenho de página (seo) nem para o build (vite).
---

# Tailwind CSS no wabazsms-landing

## Visão geral

O site usa Tailwind 4 com os **mesmos tokens do app**, tirados do protótipo
(`../wabazsms-docs/prototipo/`): Inter, paleta neutra quente, acento verde `#0f7a52`.
Não usa shadcn/ui: o site é estático, focado em SEO e Core Web Vitals, e cada
dependência de componente pesa no JavaScript entregue.

## Regras (faça)

- **Configuração em CSS.** O CSS global (no modelo oficial, `app/app.css`; siga a
  skill `arquitetura`) importa o Tailwind e os tokens; não existe
  `tailwind.config.js`. O plugin `@tailwindcss/vite` já está no `vite.config.ts`.

  ```css
  /* app/app.css */
  @import "tailwindcss";
  @import "./estilos/tokens.css";

  @theme inline {
    --color-fundo: var(--cor-fundo);
    --color-superficie: var(--cor-superficie);
    --color-borda: var(--cor-borda);
    --color-texto: var(--cor-texto);
    --color-texto-2: var(--cor-texto-2);
    --color-texto-3: var(--cor-texto-3);
    --color-destaque: var(--cor-destaque);
    --color-destaque-hover: var(--cor-destaque-hover);
    --color-destaque-suave: var(--cor-destaque-suave);
    --radius-padrao: var(--raio);
    --radius-cartao: var(--raio-lg);
    --shadow-pop: var(--sombra-pop);
    --font-sans: "Inter Variable", Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    --font-mono: var(--fonte-mono);
  }

  @layer base {
    body { @apply bg-fundo text-texto font-sans antialiased; }
  }
  ```

- **Valores iguais aos do protótipo e do app.** `tokens.css` tem os mesmos nomes e
  valores da tabela da skill `componentes-design` do `wabazsms-app` (ex.:
  `--cor-texto: #171716`, `--cor-destaque: #0f7a52`, `--raio: 8px`,
  `--raio-lg: 12px`). Os repositórios são separados (ADR-001): mudou um valor num,
  pergunte ao Gabriel e mude no outro na mesma tarefa.

- **Variável que aponta para outra vai em `@theme inline`;** variável que não deve
  gerar classe fica em `:root`.

- **Fonte auto-hospedada.** `import '@fontsource-variable/inter'` no `root.tsx` (forma
  do README do Fontsource) e `font-family: "Inter Variable"`. Troque o link do Google
  Fonts que vem no modelo oficial do React Router: sem requisição a terceiros antes do
  consentimento e compatível com CSP estrita.

- **Classes só de token; tamanhos especiais por variável.**

  ```tsx
  <a className="inline-flex h-(--altura-botao-lg) items-center rounded-padrao bg-destaque px-5 text-white hover:bg-destaque-hover">
    Criar conta
  </a>
  ```

- **Interação com HTML nativo.** Perguntas frequentes com `<details>`/`<summary>`,
  âncoras para navegação na página, `<dialog>` se precisar de modal. Estado visual
  com variantes (`open:`, `hover:`, `focus-visible:`), não com JavaScript.

- **Classe inteira em mapa**, nunca montada por concatenação (o Tailwind lê o código
  como texto).

- **Acessibilidade e contraste.** Foco visível (`focus-visible:outline-2
  outline-destaque`), texto essencial em `texto` ou `texto-2`; `texto-3` (#8b8a84) não
  atinge 4,5:1 sobre branco, só para texto auxiliar.

- **Responsivo pelos pontos padrão** (`sm`, `md`, `lg`); crie `--breakpoint-*` só se o
  protótipo pedir.

## Anti-padrões (não faça)

- Cor, raio ou sombra soltos ou da paleta padrão.

  ```tsx
  // errado
  <section className="bg-[#0f7a52] rounded-[14px] text-gray-500" />
  ```

- Instalar shadcn/ui, Base UI, Radix ou biblioteca de animação para o site sem pedido.
- `tailwind.config.js` copiado da v3; `'text-' + tom`.
- Tema escuro sem pedido (o modelo oficial traz `dark:`; remova).
- Token com nome ou valor diferente do app para a mesma coisa.
- Fonte por `<link>` do Google Fonts.
- CSS de página com `@apply` em excesso no lugar de utilitários.

## Referências

- Guia: `../wabazsms-docs/guias/tecnologias/tailwind-shadcn.md` (parte de Tailwind)
- Documentação: https://tailwindcss.com/docs/theme e
  https://tailwindcss.com/docs/installation/using-vite
- Tokens de referência: skill `componentes-design` do `wabazsms-app` e o protótipo
- Constituição: `.agents/rules/AGENTS.md` (seções 3 e 7)
- Skills relacionadas: `tecnologias/vite`, `tecnologias/react-router-prerender`, `seo`,
  `conversao`, `arquitetura`
