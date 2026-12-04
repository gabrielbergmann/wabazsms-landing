# PRD técnico — wabazsms-landing

> PRD técnico deste repositório. O produto e os requisitos estão no **PRD do produto**:
> `../wabazsms-docs/prd.md` (seção Site comercial, RF-SITE-*).

## Responsabilidade

Site comercial do WabazSMS: apresentar o produto, explicar os níveis e levar o
visitante a criar conta no app. Alta conversão, SEO e medição com Google Analytics 4.

## Requisitos atendidos

RF-SITE-01, RF-SITE-02 e RF-SITE-03 do PRD do produto.

## Páginas

Início, Como funciona, Níveis, Perguntas frequentes, Termos de Uso e Política de Privacidade (DP-07 do PRD do produto).

## Conteúdo comercial

Fatos vêm do PRD do produto. Promessa forte (preço provisório, prazo, número, garantia)
só com o comentário `// REVISAR ANTES DE PUBLICAR: Pnn — motivo` em `app/conteudo/` e a
mesma linha em `CONTEUDO-A-REVISAR.md`, na raiz; um teste compara as duas listas. Prova
social nunca é inventada, nem marcada (spec 002, ADR-012). Os preços dos níveis (DP-01) e
as tentativas (DP-02) aparecem como provisórios e marcados (ADR-013).

## Stack

React Router em modo framework com pré-renderização, Vite, Tailwind CSS, Vitest,
Docker (imagem final servindo arquivos estáticos). Versões exatas são fixadas na spec
de fundação.

## Decisões deste repositório

As ADRs do produto valem aqui. ADRs novas do site são registradas abaixo pela skill
`sdd-exec`.

- **ADR-001 — Páginas, rotas e lista única** (spec 001-site-comercial). Decisão: páginas
  `/`, `/como-funciona`, `/niveis`, `/perguntas-frequentes`, `/termos`, `/privacidade`, mais
  `/404` pré-renderizada (`noindex`); `app/seo/rotas.ts` é a fonte única de `routes.ts`,
  `prerender` e sitemap. Justificativa: DP-07; uma lista só impede página fora do sitemap.
- **ADR-002 — URLs do site e do app por variável de build** (spec 001-site-comercial).
  Decisão: `VITE_SITE_URL` e `VITE_APP_URL`, validadas num módulo único, com os padrões da
  DP-06 (`https://sms.cronn.dev`, `https://app.sms.cronn.dev`). Justificativa: build
  reproduzível sem `.env` e domínio trocável sem mudar código.
- **ADR-003 — GA4 direto pelo gtag.js, modo básico** (spec 001-site-comercial). Decisão:
  sem GTM e sem script inline; `carregarGa4` define o padrão negado, concede
  `analytics_storage` e insere o gtag.js só após o aceite; sem `VITE_GA4_ID`, sem banner.
  Justificativa: RF-SITE-02 e DP-24 (nada do Google antes do aceite), CSP sem hash extra.
- **ADR-004 — Escolha de consentimento em `localStorage` por 6 meses** (spec
  001-site-comercial). Decisão: chave `wabazsms_consentimento` `{ medicao, versao, data }`,
  versão `2026-12-03`; Aceitar, Recusar e Preferências com o mesmo peso. Justificativa:
  DP-24; `localStorage` não trafega em requisição.
- **ADR-005 — CSP com hashes calculados após o build** (spec 001-site-comercial). Decisão:
  `scripts/pos-build.ts` calcula o SHA-256 dos scripts inline do HTML gerado e grava
  `build/nginx/csp.conf`, incluído pelo nginx. Justificativa: CSP estrita sem
  `'unsafe-inline'` num site estático sem nonce.
- **ADR-006 — nginx não root com 404 real** (spec 001-site-comercial). Decisão:
  `nginx/nginx-unprivileged:1.30-alpine` na porta 8080, `try_files $uri $uri/index.html
  =404`, `error_page 404 /404/index.html`, cabeçalhos de segurança num arquivo incluído em
  cada `location`, HSTS com `includeSubDomains` sem `preload`. Justificativa: 404 correto
  para SEO e imagem sem root.
- **ADR-007 — Visual com os tokens do app, Lucide e HTML nativo** (spec 001-site-comercial).
  Decisão: mesmos nomes e valores de tokens do app, Inter auto-hospedada, ícones
  `lucide-react`, ilustração do hero em HTML/CSS, imagem social 1200×630 e favicon SVG.
  Justificativa: mesma identidade do app e LCP de texto.
- **ADR-008 — Textos restritos ao PRD** (spec 001-site-comercial). Decisão: todo texto em
  `app/conteudo/`, só com fatos do PRD; valores provisórios das DPs fora do site; Termos e
  Privacidade como rascunho para revisão jurídica; teste que barra marcador, nome de
  provedor e promessa proibida. Justificativa: constituição, seção 3, e skill `conversao`.
- **ADR-009 — Conferência do HTML no próprio build** (spec 001-site-comercial). Decisão: o
  pós-build falha se faltar página, sitemap ou robots, ou se um HTML não tiver título,
  descrição, canônica do domínio, exatamente um `<h1>` ou tiver marcador pendente.
  Justificativa: sem CI, o build é a barreira.
- **ADR-010 — Vitest com configuração própria** (spec 001-site-comercial). Decisão:
  `vitest.config.ts` com `@vitejs/plugin-react`, jsdom e cobertura v8 mínima de 80%.
  Justificativa: o plugin `reactRouter()` não é documentado no Vitest.
- **ADR-011 — `pnpm preview` com o roteamento do nginx** (spec 001-site-comercial).
  Decisão: plugin `previaComoNginx` serve `/<caminho>/index.html`, 404 real e a CSP de
  `build/nginx/csp.conf` na prévia. Justificativa: o `vite preview` devolvia a página Início
  em `/niveis`; a conferência visual precisa ver o que a produção mostra.
- **ADR-012 — Promessas fortes só marcadas e listadas** (spec 002-redesign-conversao).
  Decisão: `// REVISAR ANTES DE PUBLICAR: Pnn` no conteúdo, linha `Pnn` em
  `CONTEUDO-A-REVISAR.md` e teste que falha se um ID existir só num dos lados; depoimento,
  cliente, avaliação e estatística de uso seguem proibidos mesmo marcados. Substitui a parte
  de "valores provisórios fora do site" da ADR-008. Justificativa: o Gabriel liberou
  promessa forte com marcação; a lista única impede publicar sem revisão.
- **ADR-013 — DP-01 e DP-02 publicados como provisórios** (spec 002-redesign-conversao).
  Decisão: R$ 9/13/19 e 1/até 2/até 3 tentativas em `valores.ts`, marcados (P03, P04), com
  "o valor exato aparece no app antes da compra" ao lado. Justificativa: preço visível
  converte; a frase protege contra divergência com o painel.
- **ADR-014 — Movimento sem biblioteca** (spec 002-redesign-conversao). Decisão:
  `IntersectionObserver`, transições CSS, View Transitions e `animation-timeline` sob
  `@supports`; nenhuma dependência nova. Justificativa: tudo é opacidade e deslocamento;
  o JavaScript inicial da Início ficou em 148,3 KB gzip (orçamento 150 KB), e qualquer
  biblioteca de animação pede ADR.
- **ADR-015 — Revelar só abaixo da dobra, uma vez** (spec 002-redesign-conversao).
  Decisão: o HTML sai visível; após a hidratação, `iniciarRevelarAoRolar` marca como
  `oculto` só os blocos `data-revelar` abaixo da janela e os revela ao entrar; nada com
  redução de movimento. Justificativa: sem piscar e sem esconder conteúdo de quem não roda
  JavaScript.
- **ADR-016 — Demonstração do hero em React com pausa** (spec 002-redesign-conversao).
  Decisão: `useCicloDemo` com etapas temporizadas, pausa por botão (WCAG 2.2.2), fora da
  tela e com aba oculta; quadro final parado com redução de movimento. Justificativa:
  sequência testável com temporizadores falsos, sem vídeo nem GIF.
- **ADR-017 — Transição entre páginas com `<ViewTransition>` do React** (spec
  002-redesign-conversao). Decisão: `<ViewTransition default="pagina">` em volta do
  conteúdo e do rodapé no `LayoutSite`, cabeçalho com `view-transition-name` próprio e
  `@view-transition { navigation: auto; }`. Justificativa: a prop `viewTransition` do React
  Router 8.5.3 está obsoleta; API nativa sem JavaScript extra.
- **ADR-018 — Tokens exclusivos do site em bloco separado** (spec 002-redesign-conversao).
  Decisão: verde forte, borda e brilho do acento, `noite`, sombras e raio de bloco num bloco
  próprio de `tokens.css`, sem mudar os tokens do app. Justificativa: profundidade e
  personalidade sem desviar da identidade do app.
- **ADR-019 — Nenhum atributo `style` no HTML** (spec 002-redesign-conversao). Decisão:
  atrasos e variações por classes inteiras em mapa; o pós-build falha se algum HTML tiver
  `style=`. Justificativa: a CSP tem `style-src 'self'` sem `'unsafe-inline'`.
- **ADR-020 — Novos locais do evento de conversão** (spec 002-redesign-conversao).
  Decisão: `LocalCriarConta` ganha `como_funciona` e `LocalEntrar` ganha `chamada_final`.
  Justificativa: medir cada chamada nova com o mesmo evento.
- **ADR-021 — Listas sem ícone decorativo e grades presas à largura do celular** (spec
  002-redesign-conversao). Decisão: segurança e equipe em listas tipográficas com
  divisórias; grades de uma coluna com `grid-cols-[minmax(0,1fr)]`. Justificativa: a lista
  com ícone em quadrado parecia modelo pronto; a grade crescia além de 375 px.

## Questões em aberto

- Domínio provisório `sms.cronn.dev` (DP-06), configurável.
- ID da propriedade GA4 por variável de ambiente (sem ID, nada é carregado); sem Google Tag Manager, só a Google tag (gtag.js) com Consent Mode v2 no modo básico.
