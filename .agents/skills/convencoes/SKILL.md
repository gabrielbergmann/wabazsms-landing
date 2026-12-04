---
name: convencoes
description: >-
  Convenções de código do wabazsms-landing: nomes em português sem acento, arquivos em
  kebab-case, componentes em PascalCase, textos em app/conteudo, formatação de valores
  em reais e datas no fuso America/Sao_Paulo, testes Vitest ao lado do arquivo,
  Conventional Commits, pnpm check e pnpm build. Use ao nomear arquivo, componente,
  função ou variável, escrever texto do site, exibir valor em reais, sugerir mensagem
  de commit ou concluir uma tarefa. Palavras-gatilho: nome, renomear, arquivo, texto,
  reais, commit, pnpm check, pnpm build.
---

# Convenções do wabazsms-landing

## Visão geral

Mesmas convenções do app (ADR-016): código em português sem acento, APIs de
bibliotecas com nome original, texto do site em português do Brasil. O que muda aqui
é que todo texto vive em `app/conteudo/` e que o build estático também é verificação.

## Regras (faça)

- **Nomes.**

  | O quê | Padrão | Exemplo |
  |---|---|---|
  | Pasta e arquivo | kebab-case | `como-funciona.tsx`, `dados-estruturados.ts` |
  | Componente | PascalCase | `ChamadaFinal`, `BannerConsentimento` |
  | Módulo de rota | nome da página | `routes/perguntas-frequentes.tsx` |
  | Conteúdo | `conteudo` + página | `conteudoInicio` em `conteudo/inicio.ts` |
  | Função | verbo no infinitivo | `montarMeta`, `registrarEvento` |
  | Teste | `.spec.ts(x)` ao lado | `metadados.spec.ts` |

  Exceções de biblioteca: o módulo de rota exporta `default`, `meta`, `links` e
  `loader` porque o React Router exige esses nomes.

- **Conteúdo tipado.** Cada arquivo de conteúdo tem um tipo, para que faltar um
  campo (por exemplo, a descrição de SEO) quebre o typecheck.

  ```ts
  // app/conteudo/tipos.ts
  export type SeoPagina = { titulo: string; descricao: string; caminho: string; imagem?: string };
  export type ConteudoPagina = { seo: SeoPagina };
  ```

- **Valores em reais por utilitário**, a partir de centavos inteiros, com
  `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`, num único
  `app/utilitarios/dinheiro.ts`. Datas (por exemplo, "atualizado em" nos Termos) com
  `timeZone: 'America/Sao_Paulo'`.

  ```ts
  export const formatarDinheiro = (centavos: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(centavos / 100);
  ```

- **Texto em pt-BR, claro e verificável.** Frases curtas, voz ativa, termos do
  Glossário do PRD (nível, carteira, WABA, BM). Regras do que pode ser afirmado na
  skill `conversao`.

- **Testes Vitest** para utilitários e componentes com lógica (`montarMeta`, geração
  do sitemap, banner de consentimento), ao lado do arquivo.

- **Verificação antes de concluir:** `pnpm check` sempre; `pnpm build` quando mudar
  rotas, metadados ou build, conferindo o HTML gerado de cada rota. Relate o resultado
  como saiu.

- **Commits: Conventional Commits em português, direto na `main`.** Sugira; só
  execute quando pedido.

  ```
  feat(inicio): adiciona seção de como funciona
  fix(seo): corrige URL canônica das páginas internas
  chore(analytics): atualiza eventos de clique em criar conta
  ```

- **Só pnpm.** Nada de npm, yarn ou bun.

## Anti-padrões (não faça)

- Frase solta em JSX, ou o mesmo texto repetido em dois componentes.
- Formatar valor com `toFixed(2)` ou concatenar "R$".
- Nome misturando idiomas (`HeroSection`, `secaoPricing`) ou com acento.
- Declarar concluído sem `pnpm check`, ou mudar rota sem `pnpm build`.
- Commit, push, `pnpm dev` ou alteração na propriedade do GA sem pedido.

## Referências

- Constituição: `.agents/rules/AGENTS.md` (seções 1, 5, 6, 8, 9)
- PRD do produto: `../wabazsms-docs/prd.md` (ADR-006, ADR-014, ADR-016)
- Guias: `../wabazsms-docs/guias/tecnologias/typescript-eslint-prettier.md`,
  `../wabazsms-docs/guias/tecnologias/vitest.md`,
  `../wabazsms-docs/guias/tecnologias/node-pnpm.md`
- Skills relacionadas: `arquitetura`, `conversao`
