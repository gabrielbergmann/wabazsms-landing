# Spec 001 — Site comercial: fundação do repositório e todas as páginas

> Spec de feature (Spec-Driven Development). Deriva do PRD do produto
> (`../wabazsms-docs/prd.md`, seção Site comercial, RF-SITE-01 a 03, DP-06, DP-07, DP-18 e
> DP-24) e do PRD técnico deste repositório (`.spec/prd.md`). Escrita sem rodadas de
> perguntas, por pedido do Gabriel (02/12/2026, 23h58: "não é para me perguntar nada; se
> tiver dúvida, segue com a tua recomendação"); cada decisão tomada sem ele está registrada
> como ADR abaixo.

| Campo | Valor |
|-------|-------|
| ID | 001 |
| Slug | `site-comercial` |
| Status | Concluída |
| Criada em | 2026-12-03 |
| Atualizada em | 2026-12-03 |
| Responsável | Gabriel (produto) · agente de IA (redação e implementação) |

## Objetivo

Colocar no ar o site comercial do WabazSMS: páginas pré-renderizadas, rápidas e bem
indexadas que explicam o produto (números virtuais de WhatsApp do Brasil para receber o
código de verificação, níveis Bronze, Silver e Gold, ativação opcional na WABA e landing de
verificação) e levam o visitante a criar conta no app (HU10, RF-SITE-01 a 03), medindo
visitas e conversões no GA4 só depois do consentimento.

## Contexto

O repositório `wabazsms-landing` tem só a estrutura SDD (constituição, PRD técnico e
skills); não há código. Esta é a primeira spec: cria a fundação (React Router 8 em modo
framework com pré-renderização, Vite 8, Tailwind CSS 4, TypeScript 6.0, Vitest 5, ESLint,
Prettier, Docker) e todas as páginas da DP-07. As questões que as skills ainda marcam como
abertas (lista de páginas, domínio, validade do consentimento, endereço do app) foram
resolvidas pelas DPs do PRD do produto (DP-06, DP-07, DP-24). O preço dos níveis continua
sem valor comercial (DP-01: definido pelo Super Admin no painel), por isso o site não o
mostra.

## Escopo

**Dentro do escopo**
- Fundação: `package.json` com versões fixas (DP-18), `pnpm-workspace.yaml`, TypeScript
  estrito, ESLint, Prettier, Vitest + Testing Library, scripts `dev`, `build`, `preview`,
  `format`, `format:check`, `lint`, `typecheck`, `test`, `check`; portas 5181 (dev) e 4181
  (preview).
- Páginas (DP-07): Início, Como funciona, Níveis, Perguntas frequentes, Termos de Uso,
  Política de Privacidade e página 404.
- Cabeçalho com navegação (inclusive menu móvel), rodapé com links legais e "Preferências
  de cookies".
- SEO: metadados por rota, canônica absoluta, Open Graph, Twitter Card, JSON-LD
  (`Organization`, `WebSite`, `FAQPage`), `sitemap.xml` e `robots.txt` gerados no build,
  imagem social, favicon, fonte auto-hospedada.
- Chamadas para ação "Criar conta" (`<APP>/cadastro`) e "Entrar" (`<APP>/login`).
- GA4 com Consent Mode v2 no modo básico, banner de cookies LGPD e eventos de clique.
- Segurança: cabeçalhos HTTP no nginx da imagem, CSP com hashes dos scripts inline,
  links externos com `rel="noopener noreferrer"`.
- `Dockerfile` multistage (build + nginx não root), `.dockerignore`, `.env.example`,
  `README.md`.

**Fora do escopo**
- Preço dos níveis Bronze, Silver e Gold (DP-01) e qualquer número de uso, taxa de entrega,
  tempo médio, depoimento, logo de cliente, selo ou parceria.
- Página de preços separada, blog, formulário de contato, lista de espera, chat, newsletter.
- Google Tag Manager, sinais de anúncio (`ad_*` liberados), remarketing, modo avançado do
  Consent Mode, `user_id`, repasse de UTM ao cadastro, medição do `sign_up` no app.
- Alteração da propriedade do GA4 (eventos-chave, filtros): feita pelo Gabriel no painel.
- Tema escuro, outros idiomas.
- Build ou publicação da imagem Docker, deploy no EasyPanel, DNS e certificado.
- Texto jurídico final: Termos e Privacidade saem como rascunho para revisão jurídica.

## Histórias de usuário

- **HU01** — Como visitante, quero entender em poucos segundos o que o WabazSMS vende e
  como funciona, para decidir se ele resolve meu problema de verificação do WhatsApp.
- **HU02** — Como visitante, quero comparar os níveis Bronze, Silver e Gold e conhecer as
  regras de cobrança, para escolher com segurança antes de criar conta.
- **HU03** — Como visitante, quero encontrar respostas às dúvidas comuns e ler os Termos e
  a Política de Privacidade, para confiar no serviço.
- **HU04** — Como visitante convencido, quero um botão claro para criar conta ou entrar no
  app em qualquer página, para começar sem procurar.
- **HU05** — Como visitante, quero decidir se aceito cookies de medição e poder mudar a
  escolha depois, para ter minha privacidade respeitada (LGPD).
- **HU06** — Como Gabriel (dono do produto), quero medir visitas e cliques de conversão no
  GA4, para avaliar o site.
- **HU07** — Como buscador ou rede social, quero HTML completo com metadados, dados
  estruturados, sitemap e robots, para indexar e exibir bem as páginas.
- **HU08** — Como Gabriel, quero publicar o site como imagem Docker de arquivos estáticos
  com cabeçalhos de segurança, para hospedar no EasyPanel sem servidor de aplicação.

## Atores / Personas

| Ator | Papel nesta feature |
|------|---------------------|
| Visitante (operador de WhatsApp, agência, pessoa física) | Lê as páginas, decide sobre cookies, clica em "Criar conta" ou "Entrar". |
| Buscadores e redes sociais | Leem HTML, metadados, JSON-LD, sitemap e robots. |
| Google Analytics 4 | Recebe visitas e eventos só após o aceite. |
| Gabriel / Miguel | Revisam textos, configuram variáveis de build e a propriedade GA4, fazem o deploy. |

## Requisitos Funcionais (EARS)

**Páginas e conteúdo**
- **RF01** (HU01, HU02, HU03) — O site DEVE publicar as páginas `/` (Início),
  `/como-funciona`, `/niveis`, `/perguntas-frequentes`, `/termos` e `/privacidade`, cada
  uma como HTML pré-renderizado com o conteúdo completo no próprio arquivo. _(ubíquo)_
- **RF02** (HU01) — A página Início DEVE apresentar, nesta ordem: proposta de valor com
  "Criar conta"; como funciona em passos; os três níveis sem preço, com o aviso "o preço
  aparece no app antes da compra"; ativação opcional na WABA e gestão de BMs; landing de
  verificação com os prazos e preços do RF-LP-02 (24 h R$ 15,00, 48 h R$ 20,00, 72 h
  R$ 25,00) e o aviso de que ela não garante a aprovação pela Meta; regras claras de
  cobrança; segurança da conta; perguntas frequentes resumidas; chamada final. _(ubíquo)_
- **RF03** (HU02) — A página Níveis DEVE descrever a estratégia de cada nível conforme
  RF-ROT-03 a 05 e ADR-008 e NÃO DEVE exibir preço, janela em minutos nem número de
  tentativas. _(ubíquo)_
- **RF04** (HU03) — As páginas Termos de Uso e Política de Privacidade DEVEM exibir, no
  topo, o aviso "Rascunho para revisão jurídica" e cobrir: saldo não expira e não é
  devolvido em dinheiro (RF-CAR-07); código entregue é venda concluída (RF-PED-07); LGPD
  (dados tratados, finalidades, bases legais, compartilhamento, direitos do titular,
  cookies); retenção do RNF-09 (texto do SMS e código por 30 dias, registros de acesso por
  6 meses, registros financeiros por 5 anos). _(ubíquo)_
- **RF05** (HU01–HU03) — Todo texto comercial DEVE vir de arquivos em `app/conteudo/` e
  DEVE ter origem no PRD do produto; o site NÃO DEVE conter número de uso, estatística,
  depoimento, logo de cliente, selo, promessa de resultado nem nome de provedor. _(ubíquo)_
- **RF06** — QUANDO o visitante acessar um caminho inexistente, o site DEVE exibir a
  página 404 com link para o Início, e o servidor DEVE responder com status HTTP 404.
  _(evento)_

**Chamadas para ação**
- **RF07** (HU04) — Toda página DEVE oferecer, no cabeçalho, os links "Entrar"
  (`<URL do app>/login`) e "Criar conta" (`<URL do app>/cadastro`), abrindo na mesma aba.
  _(ubíquo)_
- **RF08** (HU04) — A página Início, a página Níveis e a chamada final DEVEM repetir o
  botão "Criar conta" com o mesmo rótulo e o mesmo destino. _(ubíquo)_
- **RF09** (HU04) — ENQUANTO a largura da tela for menor que 768 px, o cabeçalho DEVE
  esconder a navegação atrás de um botão de menu acessível (`aria-expanded`), que fecha ao
  navegar. _(estado)_

**SEO**
- **RF10** (HU07) — Cada página DEVE ter `<title>` e `meta description` únicos, `<link
  rel="canonical">` absoluto sem parâmetros (URL base de `VITE_SITE_URL`, padrão
  `https://sms.cronn.dev`), `og:title`, `og:description`, `og:url`, `og:image`,
  `og:type`, `og:locale` = `pt_BR`, `twitter:card` e um único `<h1>`. _(ubíquo)_
- **RF11** (HU07) — Toda página DEVE conter JSON-LD `Organization` (Cronn) e `WebSite`
  (WabazSMS); a página de perguntas frequentes DEVE conter também `FAQPage` com
  exatamente as perguntas e respostas visíveis nela. _(ubíquo)_
- **RF12** (HU07) — O build DEVE gerar `sitemap.xml` com as URLs absolutas das seis
  páginas publicadas (sem a 404) e `robots.txt` que permite tudo e aponta para o
  sitemap. _(ubíquo)_
- **RF13** (HU07) — A página 404 DEVE ter `meta robots` = `noindex`. _(ubíquo)_

**Consentimento e medição**
- **RF14** (HU06) — ONDE `VITE_GA4_ID` estiver definido com um ID válido (`G-...`), o site
  DEVE oferecer o banner de cookies; SE `VITE_GA4_ID` estiver vazio ou inválido, ENTÃO o
  site NÃO DEVE carregar nenhum script do Google nem exibir o banner. _(opcional /
  indesejado)_
- **RF15** (HU05) — ENQUANTO não houver escolha válida guardada, o site DEVE exibir o
  banner com as ações "Aceitar", "Recusar" e "Preferências", com o mesmo destaque visual,
  sem bloquear a leitura, e NÃO DEVE carregar o Google tag. _(estado)_
- **RF16** (HU05, HU06) — QUANDO o visitante aceitar a medição, o site DEVE gravar a
  escolha (versão do texto e data), definir o padrão de consentimento negado para
  `ad_storage`, `ad_user_data`, `ad_personalization` e `analytics_storage`, atualizar
  `analytics_storage` para `granted` e só então inserir o script do Google tag, uma única
  vez. _(evento)_
- **RF17** (HU05) — QUANDO o visitante recusar, o site DEVE gravar a recusa e NÃO DEVE
  carregar o Google tag. _(evento)_
- **RF18** (HU05) — A escolha DEVE valer por 6 meses (DP-24); SE a escolha guardada tiver
  mais de 6 meses, versão diferente da atual ou formato inválido, ENTÃO o site DEVE
  tratá-la como ausente e exibir o banner de novo. _(indesejado)_
- **RF19** (HU05) — QUANDO o visitante clicar em "Preferências de cookies" no rodapé, o
  site DEVE reabrir as preferências; QUANDO ele passar de aceito para recusado, o site DEVE
  atualizar `analytics_storage` para `denied` e apagar os cookies `_ga` e `_ga_*` do
  domínio. _(evento)_
- **RF20** (HU06) — QUANDO o visitante clicar em "Criar conta" ou "Entrar", o site DEVE
  registrar o evento `clique_criar_conta` ou `clique_entrar` com o parâmetro `local`
  (onde está o botão), somente se o Google tag estiver carregado, sem dado pessoal.
  _(evento)_

**Segurança e entrega**
- **RF21** (HU08) — O servidor da imagem DEVE enviar em toda resposta
  `Content-Security-Policy` (sem `'unsafe-inline'` e sem `'unsafe-eval'` em
  `script-src`), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` e
  `X-Frame-Options: DENY` e `Cross-Origin-Opener-Policy: same-origin`; ONDE `VITE_GA4_ID` estiver definido no build, a CSP DEVE
  liberar as origens do GA4. _(ubíquo / opcional)_
- **RF22** (HU08) — Todo link que abre em outra aba DEVE ter `rel="noopener noreferrer"`.
  _(ubíquo)_
- **RF23** (HU08) — SE o build gerar uma página sem `<title>`, sem canônica ou contendo
  `NECESSITA CLARIFICAÇÃO`, ENTÃO o build DEVE falhar. _(indesejado)_

## Requisitos Não-Funcionais

- **RNF01 (desempenho)** — Páginas sem imagem bitmap acima da dobra; JavaScript inicial da
  página Início até 150 KB comprimido (gzip); CSS único até 30 KB comprimido; fonte Inter
  auto-hospedada só do subconjunto latino com `font-display: swap` e `preload`; nenhum
  elemento sem dimensão que desloque o layout (meta CLS ≤ 0,1, LCP ≤ 2,5 s, INP ≤ 200 ms no
  percentil 75, limites do Google).
- **RNF02 (privacidade)** — Antes do aceite, zero requisições a domínios do Google;
  nenhuma fonte, script ou imagem de terceiros; nenhum dado pessoal em evento, URL ou
  parâmetro enviado ao GA4.
- **RNF03 (acessibilidade)** — Contraste mínimo 4,5:1 para texto essencial (WCAG 2.2 AA),
  foco visível em todo elemento interativo, navegação completa por teclado, banner como
  região rotulada sem armadilha de foco, `<html lang="pt-BR">`.
- **RNF04 (segurança)** — Nenhum segredo no repositório nem em `VITE_*`; imagem final
  roda como usuário não root e contém só os arquivos estáticos e a configuração do nginx.
- **RNF05 (qualidade)** — `pnpm check` verde; cobertura de testes de pelo menos 80% em
  linhas, funções, ramos e instruções (RNF-12 do PRD).
- **RNF06 (cache)** — Arquivos de `/assets/` com `Cache-Control: public,
  max-age=31536000, immutable`; HTML com `Cache-Control: no-cache`.

## Design técnico

**Estrutura** (skills `arquitetura` e `convencoes`):

```
app/
  root.tsx                      # <html lang="pt-BR">, Meta, Links, fonte, provedor e banner de consentimento
  app.css, estilos/tokens.css   # Tailwind 4 + tokens do protótipo
  routes.ts                     # montado a partir de app/seo/rotas.ts
  configuracao/                 # ler-configuracao.ts (valida VITE_*), configuracao.ts (import.meta.env), links-app.ts
  routes/                       # inicio, como-funciona, niveis, perguntas-frequentes, termos,
                                # privacidade, nao-encontrada (404), qualquer-outra (*), sitemap, robots
  componentes/layout/           # LayoutSite, Cabecalho, Rodape
  componentes/secoes/           # Hero, Passos, Niveis, AtivacaoWaba, LandingVerificacao, RegrasClaras,
                                # Seguranca, PerguntasFrequentes, ChamadaFinal, CabecalhoPagina, DocumentoLegal...
  componentes/ui/               # ChamadaCriarConta, LinkEntrar, LinkExterno, Botao (classes)
  componentes/consentimento/    # ProvedorConsentimento, BannerConsentimento
  conteudo/                     # textos tipados por página + marca + global + consentimento
  seo/                          # config, rotas (lista única), metadados, dados-estruturados, sitemap, robots
  analytics/                    # preferencia-consentimento, carregar-ga4, eventos
  utilitarios/dinheiro.ts       # formatarDinheiro (centavos → R$)
scripts/                        # pós-build (conferência do HTML e CSP para o nginx) e prévia igual ao nginx
docker/                         # nginx.conf e cabeçalhos de segurança
public/                         # favicon.svg, imagem-social.png
```

**Fluxo de build:** `react-router build` (Vite 8 + plugin `reactRouter()`) pré-renderiza
cada caminho de `paginasPublicadas` mais `/404`, `/sitemap.xml` e `/robots.txt` em
`build/client/`; em seguida `scripts/pos-build.ts` (Node 26, TypeScript nativo) confere
cada HTML (RF23), calcula o SHA-256 de cada `<script>` inline do HTML gerado e grava
`build/nginx/csp.conf` com a CSP completa (RF21). O Dockerfile copia `build/client` e
`build/nginx/csp.conf` para a imagem nginx.

**Fluxo de consentimento** (skill `analytics-consentimento`, guia `ga4-consent-mode.md`):
nada do Google no HTML pré-renderizado. Depois da hidratação, o `ProvedorConsentimento`
lê a preferência do `localStorage`; sem ID do GA4 não faz nada; sem escolha válida mostra
o banner; com aceite chama `carregarGa4` (padrão negado → `update` granted → `js` →
`config` → `<script async src=".../gtag/js?id=...">`). O rodapé reabre as preferências pelo
contexto. `registrarEvento` só chama `gtag` se ele existir.

**SEO:** `montarMeta(seo)` gera o conjunto completo por rota (a rota mais profunda
substitui o `meta` inteiro); JSON-LD pelo descritor `script:ld+json` do React Router (sem
`dangerouslySetInnerHTML`). Sitemap e robots são rotas de recurso pré-renderizadas que
usam `gerarSitemap`/`gerarRobots`.

**Visual** (skill `tailwind`): tokens com os mesmos nomes e valores do app
(`--cor-*`, `--raio`, `--raio-lg`, `--sombra-pop`), Inter Variable, acento verde
`#0f7a52`; ícones Lucide (mesma família do protótipo); interações com HTML nativo
(`<details>` nas perguntas) e pouco JavaScript (menu móvel e banner).

### Contratos (API / dados)

Não há API nem banco. Contratos do site:

| Item | Valor |
|---|---|
| Variáveis de build (públicas) | `VITE_SITE_URL` (padrão `https://sms.cronn.dev`), `VITE_APP_URL` (padrão `https://app.sms.cronn.dev`), `VITE_GA4_ID` (opcional, formato `G-XXXXXXXX`) |
| Links do app | `GET <VITE_APP_URL>/cadastro`, `GET <VITE_APP_URL>/login` |
| Preferência no `localStorage` | chave `wabazsms_consentimento`, valor JSON `{ "medicao": true, "versao": "2026-12-03", "data": "2026-12-03T03:00:00.000Z" }` |
| Eventos GA4 | `clique_criar_conta { local: 'cabecalho' \| 'menu_movel' \| 'hero' \| 'niveis' \| 'pagina_niveis' \| 'chamada_final' \| 'rodape' }`, `clique_entrar { local: 'cabecalho' \| 'menu_movel' \| 'rodape' }` |
| Saída do build | `build/client/index.html`, `build/client/<caminho>/index.html` por página, `build/client/404/index.html`, `build/client/sitemap.xml`, `build/client/robots.txt`, `build/nginx/csp.conf` |
| Imagem Docker | `nginx/nginx-unprivileged:1.30-alpine`, porta 8080, `ARG` de build `VITE_SITE_URL`, `VITE_APP_URL`, `VITE_GA4_ID` |

### Integrações externas

- **Google Analytics 4 (gtag.js)** — só no navegador, só após o aceite; ID público por
  `VITE_GA4_ID`. Sem ID (ambiente local padrão), nenhuma chamada. Origens na CSP quando
  ativo: `script-src https://*.googletagmanager.com`; `connect-src
  https://*.google-analytics.com https://*.analytics.google.com
  https://*.googletagmanager.com`; `img-src https://*.google-analytics.com
  https://*.googletagmanager.com`.
- Nenhuma outra integração (sem Google Fonts, sem CDN).

## Dependências

- PRD do produto (DP-06, DP-07, DP-18, DP-24, RF-SITE-01 a 03) e guias de tecnologia.
- O app (`wabazsms-app`) deve expor as rotas `/cadastro` e `/login` (contrato de URL).
- Pacotes (versões fixas, conferidas no npm em 03/12/2026): `react-router` 8.5.3,
  `@react-router/dev` 8.5.3, `@react-router/node` 8.5.3, `react`/`react-dom` 19.3.1,
  `isbot` 5.2.5, `vite` 8.4.0, `tailwindcss`/`@tailwindcss/vite` 4.3.5,
  `@fontsource-variable/inter` 5.3.0, `lucide-react` 1.85.0, `typescript` 6.0.3, `eslint`
  10.16.0, `@eslint/js` 10.0.1, `typescript-eslint` 8.74.0, `eslint-plugin-react-hooks`
  7.1.1, `eslint-config-prettier` 10.1.9, `globals` 17.15.0, `prettier` 3.10.1, `vitest` e
  `@vitest/coverage-v8` 5.1.2, `@vitejs/plugin-react` 6.3.0 (só nos testes), `jsdom`
  31.0.1, `@testing-library/react` 16.3.3, `@testing-library/dom` 10.4.2,
  `@testing-library/jest-dom` 8.0.0, `@testing-library/user-event` 14.6.14, `@types/react`
  19.3.3, `@types/react-dom` 19.3.0, `@types/node` 26.6.11.
- Na instalação, `vite` 8.4.1, `lucide-react` 1.86.0 e `@vitejs/plugin-react` 6.3.1 tinham
  menos de 1 dia de publicação e foram barrados pela regra `minimumReleaseAge` do pnpm 12;
  ficaram fixadas as versões anteriores (8.4.0, 1.85.0 e 6.3.0) em vez de abrir exceção.

## Decisões técnicas (ADRs)

### ADR-001 — Páginas, rotas e lista única (atende: RF01, RF06, RF12)
- **Contexto:** a lista de páginas estava em aberto nas skills; a DP-07 a definiu.
- **Decisão:** rotas `/`, `/como-funciona`, `/niveis`, `/perguntas-frequentes`, `/termos`,
  `/privacidade`, mais `/404` (pré-renderizada, `noindex`) e `*` (navegação no cliente).
  `app/seo/rotas.ts` é a fonte única para `routes.ts`, `prerender` e sitemap. Caminhos sem
  barra final.
- **Motivo:** DP-07; uma lista só impede página fora do sitemap. Alternativas descartadas:
  `prerender: true` (publicaria qualquer rota nova sem revisão), página `/precos` (preço dos
  níveis indefinido, DP-01).
- **Consequências:** página nova exige entrada em `rotas.ts`; um teste confere o alinhamento.

### ADR-002 — URLs do site e do app por variável de build com padrão da DP-06 (atende: RF07, RF10, RF12)
- **Contexto:** a DP-06 definiu `sms.cronn.dev` e `app.sms.cronn.dev`, "configuráveis por
  variável de ambiente".
- **Decisão:** `VITE_SITE_URL` e `VITE_APP_URL`, lidas e validadas num módulo único; sem
  valor, valem os padrões da DP-06. URL inválida faz o build falhar. O nome pedido
  "SITE_URL" é atendido por `VITE_SITE_URL`, porque o código do site só enxerga variáveis
  com prefixo `VITE_`.
- **Motivo:** build reproduzível sem `.env` e domínio trocável sem mudar código.
  Alternativa descartada: marcador `[NECESSITA CLARIFICAÇÃO]` no domínio (a DP-06 já decide).
- **Consequências:** trocar o domínio exige novo build (o valor é embutido no HTML).

### ADR-003 — GA4 direto pelo gtag.js, modo básico, carregado por módulo (atende: RF14–RF20)
- **Contexto:** o guia `ga4-consent-mode.md` propõe um script inline no `<head>` com o
  padrão negado; a skill `analytics-consentimento` propõe definir o padrão dentro de
  `carregarGa4`, depois do aceite.
- **Decisão:** sem Google Tag Manager e sem script inline: `carregarGa4` (no bundle)
  define o padrão negado dos quatro sinais, atualiza `analytics_storage` para `granted`,
  chama `js` e `config` e insere `https://www.googletagmanager.com/gtag/js?id=<ID>` só
  depois do aceite. Sinais de anúncio sempre negados. Sem `VITE_GA4_ID`, nem banner nem
  link de preferências aparecem (não há cookie não essencial para consentir).
- **Motivo:** no modo básico nada do Google roda antes do aceite, então o padrão inline é
  desnecessário; dispensá-lo evita hash extra na CSP. `config` foi mantido porque é a forma
  que comprovadamente envia dados para a propriedade; o guia registra que ele segue aceito.
  Alternativas descartadas: GTM (mais uma ferramenta, regra de consentimento no contêiner
  inteiro), modo avançado (envia pings antes do aceite, contraria o RF-SITE-02).
- **Consequências:** novos eventos exigem mudança de código; a primeira página vista após o
  aceite é medida pelo `config`, as seguintes pela medição otimizada do histórico (ligada
  no painel pelo Gabriel).

### ADR-004 — Escolha de consentimento em `localStorage`, válida por 6 meses (atende: RF15, RF18, RF19)
- **Contexto:** DP-24 fixa a validade em 6 meses; o Consent Mode não guarda a escolha.
- **Decisão:** chave `wabazsms_consentimento` com `{ medicao, versao, data }`; versão do
  texto `2026-12-03`; expira 6 meses de calendário após `data`; formato inválido conta como
  ausente. Três ações com o mesmo peso ("Aceitar", "Recusar", "Preferências"); preferências
  com a categoria "Necessários" (sempre ativa) e "Medição" (desmarcada por padrão).
- **Motivo:** guia e skill; `localStorage` não trafega em requisição. Alternativa
  descartada: cookie próprio (iria a todo pedido ao servidor sem necessidade).
- **Consequências:** mudar o texto do banner exige subir a versão.

### ADR-005 — CSP com hashes calculados após o build (atende: RF21)
- **Contexto:** o React Router injeta scripts inline (contexto de hidratação, carga dos
  módulos, restauração de rolagem); o HTML é estático, sem nonce por requisição; a skill
  `seguranca` proíbe `'unsafe-inline'`.
- **Decisão:** `scripts/pos-build.ts` lê todo HTML gerado, calcula o SHA-256 de cada
  script inline e grava `build/nginx/csp.conf` com uma única CSP (`default-src 'self'`,
  `script-src 'self' <hashes>`, `style-src 'self'`, `img-src 'self' data:`, `font-src
  'self'`, `connect-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`,
  `form-action 'self'`, `object-src 'none'`, mais as origens do GA4 quando há ID). O nginx
  a inclui em todas as respostas.
- **Motivo:** CSP estrita sem servidor de aplicação. Alternativas descartadas: CSP em
  `<meta>` (não cobre `frame-ancestors`; skill pede cabeçalho), `'unsafe-inline'`
  (proibido), uma CSP por página (complexidade sem ganho real).
- **Consequências:** a CSP muda a cada build e vive junto dos arquivos gerados.

### ADR-006 — nginx não root com 404 real e cabeçalhos em arquivo incluído (atende: RF06, RF21, RNF04, RNF06)
- **Decisão:** imagem final `nginx/nginx-unprivileged:1.30-alpine` (porta 8080), `try_files
  $uri $uri/index.html =404`, `error_page 404 /404/index.html`, cabeçalhos num arquivo
  incluído em cada `location` (o `add_header` de um bloco anula o do bloco pai),
  `server_tokens off`, HSTS `max-age=31536000; includeSubDomains` (sem `preload`).
- **Motivo:** o briefing pede nginx não root; 404 com status correto é melhor para SEO
  (skill `docker`). `includeSubDomains` em `sms.cronn.dev` só alcança os subdomínios do
  próprio produto (`app.sms`, `api.sms`), todos em HTTPS. Alternativas descartadas: `nginx`
  oficial rodando como root; fallback SPA (`/index.html` com 200 para tudo).
- **Consequências:** o EasyPanel deve apontar o domínio para a porta 8080. Além dos
  cabeçalhos do RF21, a imagem envia `Cross-Origin-Opener-Policy: same-origin`.

### ADR-007 — Visual: tokens do app, Lucide e HTML nativo, sem imagens bitmap na página (atende: RNF01, RNF03)
- **Decisão:** `tokens.css` com os nomes e valores da skill `componentes-design` do app;
  `lucide-react` para ícones (mesma família do protótipo, importação por ícone); ilustração
  do hero feita em HTML/CSS (cartão de pedido marcado como ilustração, sem dado real);
  imagem social única de 1200×630 em `public/imagem-social.png`; favicon SVG.
- **Motivo:** mesma identidade do app, LCP de texto e zero imagem pesada. Alternativas
  descartadas: shadcn/ui (o site não usa, skill `tailwind`), capturas de tela do app (o app
  ainda está em construção), ícones desenhados à mão um a um.
- **Consequências:** `lucide-react` vira dependência de produção (só os ícones usados vão
  para o bundle).

### ADR-008 — Textos legais e comerciais restritos ao PRD (atende: RF02–RF05)
- **Decisão:** todo texto em `app/conteudo/`, com fatos só do PRD (tabela da skill
  `conversao`); itens provisórios das DPs que a skill `conversao` manda não publicar
  (janela de 20 min, número de tentativas, preço de exemplo, novo SMS gratuito) ficam fora.
  Termos e Privacidade em rascunho com aviso no topo; dados ainda desconhecidos (CNPJ da
  Cronn, encarregado de dados, canal de contato, foro) são citados no aviso como pontos da
  revisão jurídica, sem inventar valores. Um teste falha se o conteúdo tiver
  `NECESSITA CLARIFICAÇÃO`, nome de provedor ou promessas proibidas ("100%", "aprovação
  garantida", "parceiro oficial").
- **Motivo:** constituição, seção 3; skill `conversao`.
- **Consequências:** Gabriel e o jurídico revisam os textos antes de publicar.

### ADR-009 — Conferência do HTML gerado no próprio build (atende: RF23)
- **Decisão:** `scripts/pos-build.ts` falha (código de saída 1) se faltar o
  `index.html` de alguma página publicada, a `404`, o `sitemap.xml` ou o `robots.txt`, ou
  se um HTML não tiver `<title>`, canônica ou contiver `NECESSITA CLARIFICAÇÃO`.
- **Motivo:** a constituição (seção 6) manda conferir a saída; sem CI (ADR-014 do produto),
  o build é a barreira. Alternativa descartada: conferência manual.

### ADR-010 — Testes com configuração própria do Vitest (atende: RNF05)
- **Decisão:** `vitest.config.ts` separado com `@vitejs/plugin-react` e
  `resolve.tsconfigPaths`, ambiente `jsdom`, `globals: false`, setup com `jest-dom` e
  `cleanup`, cobertura v8 com limiar de 80% medida em `app/` e `scripts/` (exceto
  `root.tsx`, `routes.ts`, tipos e arquivos de conteúdo puro).
- **Motivo:** guia `vitest.md` (o plugin `reactRouter()` não é documentado no Vitest).
- **Consequências:** `@vitejs/plugin-react` é dependência só de desenvolvimento.

### ADR-011 — `pnpm preview` com o mesmo roteamento do nginx (atende: RF06, RF21, RNF01)
- **Contexto:** o `vite preview` devolve o `index.html` da raiz para `/niveis` (só resolve
  `/niveis/`), então a prévia mostrava a página Início em outras URLs; e não enviava a CSP.
- **Decisão:** plugin `previaComoNginx` (`scripts/previa-como-nginx.ts`, só no servidor de
  prévia e fora do pré-render do React Router) que serve `/<caminho>/index.html`, responde
  404 com a página `/404` e envia a CSP de `build/nginx/csp.conf`.
- **Motivo:** a conferência visual (RNF01, RNF03) precisa ver o que a produção mostra,
  inclusive a hidratação sob a CSP estrita. Alternativa descartada: servidor estático
  próprio fora do Vite (mais código e outra porta).
- **Consequências:** depois de cada `pnpm build`, o `pnpm preview` precisa ser reiniciado
  para ler a CSP nova.

## Riscos e trade-offs

- Textos legais sem revisão jurídica → aviso visível "Rascunho para revisão jurídica" e
  item pendente no relatório.
- Guia da ANPD sobre cookies não lido (registrado no guia) → banner equilibrado e
  revogável; revisar antes de publicar.
- Lista de origens do GA4 na CSP não conferida no DevTools com uma propriedade real →
  conferir no primeiro deploy com ID (Tag Assistant) e ajustar a CSP se algo for bloqueado.
- Imagem Docker não construída nesta tarefa (constituição, seção 4) → Gabriel roda
  `docker build` antes do primeiro deploy.
- Preço dos níveis ausente pode reduzir conversão → mensagem clara de que o preço aparece
  antes da compra; publicar quando o DP-01 tiver valores comerciais.

## Critérios de aceitação

- [x] (RF01) QUANDO `pnpm build` terminar, `build/client/` DEVE conter `index.html` e
  `<caminho>/index.html` de `/como-funciona`, `/niveis`, `/perguntas-frequentes`, `/termos`,
  `/privacidade` e `/404`, cada um com o texto da página já no HTML.
- [x] (RF02) A página Início DEVE mostrar as seções na ordem do RF02, com "R$ 15,00",
  "R$ 20,00" e "R$ 25,00" para 24, 48 e 72 horas e a frase "o preço aparece no app antes da
  compra".
- [x] (RF03) O HTML de `/niveis` NÃO DEVE conter "R$", "minutos" nem "tentativas" com
  número.
- [x] (RF04) `/termos` e `/privacidade` DEVEM mostrar "Rascunho para revisão jurídica" e
  os textos de RF-CAR-07, RF-PED-07, LGPD e retenção (30 dias, 6 meses, 5 anos).
- [x] (RF05) O teste de conteúdo DEVE passar (sem marcador, provedor ou promessa proibida).
- [x] (RF06) O nginx DEVE responder 404 com a página 404 para caminho inexistente
  (conferido na configuração e na prévia do ADR-011; a imagem não é construída nesta
  tarefa).
- [x] (RF07, RF08) Os links "Criar conta" e "Entrar" DEVEM apontar para
  `https://app.sms.cronn.dev/cadastro` e `https://app.sms.cronn.dev/login` no build padrão.
- [x] (RF09) Em 375 px de largura, o menu DEVE abrir e fechar pelo botão e fechar ao navegar.
- [x] (RF10, RF13) Cada HTML DEVE ter título e descrição únicos, canônica absoluta em
  `https://sms.cronn.dev`, Open Graph completo e um único `<h1>`; a 404 DEVE ter `noindex`.
- [x] (RF11) Toda página DEVE ter JSON-LD `Organization` e `WebSite`; `/perguntas-frequentes`
  DEVE ter `FAQPage` com o mesmo número de perguntas visíveis.
- [x] (RF12) `sitemap.xml` DEVE listar as seis URLs absolutas e `robots.txt` DEVE conter
  `Sitemap: https://sms.cronn.dev/sitemap.xml`.
- [x] (RF14) Sem `VITE_GA4_ID`, o HTML e o JavaScript gerados NÃO DEVEM referenciar
  requisição ao Google na carga, e o banner NÃO DEVE aparecer.
- [x] (RF15–RF19) Os testes do banner e da preferência DEVEM cobrir: sem escolha mostra o
  banner sem script; aceitar insere o script uma vez; recusar não insere; escolha vencida
  (mais de 6 meses) ou de outra versão reabre o banner; revogar atualiza para `denied` e
  apaga os cookies `_ga`.
- [x] (RF20) Clicar em "Criar conta" com `gtag` presente DEVE chamar
  `gtag('event', 'clique_criar_conta', { local })`; sem `gtag`, nada.
- [x] (RF21) `build/nginx/csp.conf` DEVE conter o hash de cada script inline do HTML
  gerado e não conter `'unsafe-inline'`; com `VITE_GA4_ID` definido, DEVE conter as
  origens do GA4.
- [x] (RF22) Todo `target="_blank"` DEVE vir acompanhado de `rel="noopener noreferrer"`.
- [x] (RF23) O pós-build DEVE falhar em teste quando uma página não tem título ou canônica.
- [x] (RNF05) `pnpm check` DEVE terminar sem erro, com cobertura ≥ 80%.
- [x] (RNF01, RNF03) O preview (porta 4181) DEVE ser conferido no navegador em desktop e
  mobile (375 px), sem quebra de layout, rolagem horizontal ou texto ilegível.

## Plano de implementação

1. Fundação: `package.json`, `pnpm-workspace.yaml`, `tsconfig.json`, `vite.config.ts`,
   `react-router.config.ts`, `vitest.config.ts`, ESLint, Prettier, `.gitignore`; instalar
   dependências fixas.
2. Configuração (`configuracao.ts`) e utilitário de dinheiro, com testes.
3. Tokens e CSS global; fonte; componentes de UI e layout (cabeçalho, menu móvel, rodapé).
4. SEO: `rotas.ts`, `routes.ts`, `montarMeta`, dados estruturados, sitemap e robots, com testes.
5. Conteúdo de todas as páginas em `app/conteudo/` e seções; rotas das páginas e 404.
6. Analytics: preferência, carga do GA4, eventos, provedor e banner, com testes.
7. Pós-build (conferência e CSP), nginx, Dockerfile, `.dockerignore`, `.env.example`, README.
8. `pnpm check`, `pnpm build`, conferência do HTML gerado; preview e revisão visual em
   desktop e mobile; correções.

## Skills relacionadas

- `.agents/skills/arquitetura/` — pastas, lista única de rotas, conteúdo separado.
- `.agents/skills/convencoes/` — nomes, testes ao lado, dinheiro em centavos.
- `.agents/skills/conversao/` — ordem das seções, CTA única, fatos permitidos.
- `.agents/skills/seo/` — `montarMeta`, JSON-LD, sitemap, robots, Core Web Vitals.
- `.agents/skills/analytics-consentimento/` — GA4 só após consentimento, banner, eventos.
- `.agents/skills/seguranca/` — cabeçalhos, CSP, links externos, sem segredos.
- `.agents/skills/tecnologias/react-router-prerender/` — `ssr: false` + `prerender`, rotas de recurso.
- `.agents/skills/tecnologias/vite/` — configuração, `VITE_*`, código só do navegador.
- `.agents/skills/tecnologias/tailwind/` — tokens, Inter auto-hospedada, classes só de token.
- `.agents/skills/tecnologias/docker/` — multistage, nginx, 404 real.

## Checklist de autorrevisão da spec

- [x] Nenhum marcador `[NECESSITA CLARIFICAÇÃO]` pendente.
- [x] Todo RF é observável, testável e usa um padrão EARS.
- [x] Todo RF rastreia a uma história de usuário; todo critério rastreia a um RF.
- [x] "Fora do escopo" está preenchido.
- [x] RNF são mensuráveis (sem termos vagos).
- [x] Critérios de aceitação são verificáveis.
- [x] Toda ADR tem motivo e alternativas descartadas.
- [x] A spec não contém código de produção (descreve o quê/porquê, não o como).
- [x] Sem complexidade não justificada (sem "pode vir a precisar").
