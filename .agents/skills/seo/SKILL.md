---
name: seo
description: >-
  SEO do wabazsms-landing: metadados por rota (título, descrição, canônica, Open
  Graph, Twitter), dados estruturados schema.org em JSON-LD, sitemap e robots gerados
  da lista única de páginas, lang pt-BR, Core Web Vitals (LCP, INP, CLS), imagens e
  fontes otimizadas. Use ao criar página, mudar título ou descrição, adicionar imagem,
  mexer em sitemap, robots, canônica, Open Graph, JSON-LD ou desempenho. Palavras-gatilho:
  meta, title, description, canonical, og:image, schema.org, JSON-LD, sitemap, robots,
  Lighthouse, LCP, CLS, INP, imagem, fonte. Não use para eventos do GA4
  (analytics-consentimento).
---

# SEO no wabazsms-landing

## Visão geral

Toda página publicada sai em HTML pré-renderizado com título, descrição, URL
canônica, Open Graph e dados estruturados, e entra no sitemap (RF-SITE-01,
constituição seção 7). Uma função monta os metadados e uma lista gera sitemap e
prerender, para que nenhuma página escape sem SEO.

## Regras (faça)

- **Metadados sempre por `montarMeta`.** Recebe o bloco `seo` do conteúdo e devolve
  título, descrição, canônica, Open Graph e Twitter. A URL base vem de
  `app/seo/config.ts`.

  ```ts
  // app/seo/metadados.ts
  import type { MetaDescriptor } from 'react-router';
  import { configSite } from './config';

  export function montarMeta(seo: SeoPagina): MetaDescriptor[] {
    const url = new URL(seo.caminho, configSite.urlBase).toString();
    const imagem = new URL(seo.imagem ?? configSite.imagemSocialPadrao, configSite.urlBase).toString();
    return [
      { title: `${seo.titulo} | ${configSite.nome}` },
      { name: 'description', content: seo.descricao },
      { tagName: 'link', rel: 'canonical', href: url },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:site_name', content: configSite.nome },
      { property: 'og:title', content: seo.titulo },
      { property: 'og:description', content: seo.descricao },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imagem },
      { name: 'twitter:card', content: 'summary_large_image' },
    ];
  }
  ```

  Título único por página (até ~60 caracteres), descrição única (até ~155), ambos
  escritos a partir do PRD (skill `conversao`). Teste `montarMeta` com Vitest.

- **URL base e domínio estão em aberto.**
  `[NECESSITA CLARIFICAÇÃO: domínio do site comercial dentro de cronn.dev]`. Não
  publique canônica, sitemap nem robots com domínio chutado; deixe o valor em
  `app/seo/config.ts` com a marcação e faça o build falhar se ela chegar ao HTML.

- **Canônica absoluta, sem parâmetros** (nada de `?utm_...`), com o mesmo padrão
  de barra final em todo o site.

- **`<html lang="pt-BR">`** no `root.tsx`, um único `<h1>` por página e hierarquia
  de títulos sem pular níveis.

- **Dados estruturados em JSON-LD, só com fatos do PRD.** No mínimo
  `Organization` (Cronn) e `WebSite`. `FAQPage` só se a página de perguntas existir e
  o texto estiver visível nela. Gere o objeto em `app/seo/dados-estruturados.ts`.

  ```tsx
  // app/seo/dados-estruturados.ts
  export const organizacao = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Cronn',
    url: configSite.urlBase,
  };

  // no módulo de rota: o React Router serializa o JSON-LD pelo próprio meta
  export const meta: Route.MetaFunction = () => [
    ...montarMeta(conteudoInicio.seo),
    { 'script:ld+json': organizacao },
  ];
  ```

  Confirme o suporte ao descritor `script:ld+json` na versão fixada (guia
  `react-router.md`). Não monte `<script>` com `dangerouslySetInnerHTML` à mão.

  Valide no Rich Results Test do Google antes de publicar.

- **Sitemap e robots gerados no build** a partir de `paginasPublicadas`
  (`app/seo/rotas.ts`). O robots aponta para o sitemap com URL absoluta.

  ```ts
  export function gerarSitemap(urlBase: string): string {
    const urls = paginasPublicadas
      .map((p) => `<url><loc>${new URL(p.caminho, urlBase)}</loc></url>`)
      .join('');
    return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  }
  ```

- **Core Web Vitals no verde** (limites do Google no percentil 75: LCP até 2,5 s, INP
  até 200 ms, CLS até 0,1):
  - Imagem principal (LCP) com `fetchpriority="high"`, sem `loading="lazy"`; as
    demais com `loading="lazy"` e `decoding="async"`.
  - Toda imagem com `width` e `height` (ou `aspect-ratio`) para não deslocar layout.
  - Formatos modernos (AVIF ou WebP) com tamanhos responsivos (`srcset`, `sizes`).
  - `alt` descritivo em português; imagem decorativa com `alt=""`.
  - Fonte Inter auto-hospedada, subconjunto latino, `font-display: swap` e
    `preload` só do arquivo usado acima da dobra.
  - JavaScript mínimo; o GA4 só entra após consentimento e de forma assíncrona.
  - Meça com Lighthouse no build de produção antes de concluir mudança visual.

- **Imagem social** de 1200×630, por página quando fizer sentido, padrão em
  `configSite.imagemSocialPadrao`.

## Anti-padrões (não faça)

- Página sem `meta` ou com título e descrição copiados de outra.
- Metadados escritos à mão em cada rota em vez de `montarMeta`.
- Dados estruturados com fato inventado: `AggregateRating`, `Review`, `Offer` com
  preço em aberto, número de clientes, selo.

  ```json
  // errado: avaliação que não existe
  { "@type": "Product", "aggregateRating": { "ratingValue": "4.9", "reviewCount": "1200" } }
  ```

- Conteúdo carregado no navegador depois da hidratação (o buscador vê página vazia).
- Imagem sem dimensões, GIF pesado, vídeo em reprodução automática acima da dobra.
- Bloquear CSS ou JS no `robots.txt`; publicar `noindex` por engano em produção.
- Canônica relativa ou apontando para domínio de teste.

## Referências

- Constituição: `.agents/rules/AGENTS.md` (seção 7)
- PRD técnico: `.spec/prd.md` (Páginas, Questões em aberto)
- PRD do produto: `../wabazsms-docs/prd.md` (RF-SITE-01, RF-SITE-03)
- Guias: `../wabazsms-docs/guias/tecnologias/react-router.md`,
  `../wabazsms-docs/guias/tecnologias/vite.md`
- Skills relacionadas: `arquitetura`, `conversao`, `seguranca`
