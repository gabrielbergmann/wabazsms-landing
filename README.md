# wabazsms-landing

Site comercial do WabazSMS: páginas pré-renderizadas em HTML, focadas em SEO e conversão,
com Google Analytics 4 carregado só depois do consentimento. Especificação em
[`.spec/specs/001-site-comercial.md`](.spec/specs/001-site-comercial.md).

## Stack

React Router 8 (modo framework, `ssr: false` + `prerender`), Vite 8, Tailwind CSS 4,
TypeScript 6.0 estrito, Vitest 5 + Testing Library, ESLint 10, Prettier 3, pnpm 12,
Node 26 LTS. Imagem final: nginx sem root servindo arquivos estáticos.

## Comandos

```bash
pnpm install       # dependências (versões fixas)
pnpm dev           # desenvolvimento em http://localhost:5181
pnpm build         # HTML de todas as rotas, sitemap.xml, robots.txt e build/nginx/csp.conf
pnpm preview       # confere o build em http://localhost:4181 (não é servidor de produção)
pnpm check         # format:check + lint + typecheck + testes com cobertura (obrigatório)
pnpm format        # formata o código
```

## Variáveis de build

Todas são públicas (vão para o HTML e o JavaScript). Veja [`.env.example`](.env.example).

| Variável | Padrão | Uso |
|---|---|---|
| `VITE_SITE_URL` | `https://sms.cronn.dev` | Canônica, Open Graph, sitemap e robots |
| `VITE_APP_URL` | `https://app.sms.cronn.dev` | "Criar conta" → `/cadastro`, "Entrar" → `/login` |
| `VITE_GA4_ID` | vazio | ID `G-...` do GA4; vazio = sem Google e sem banner de cookies |
| `VITE_GTM_ID` | `GTM-53N8RRR9` | Contêiner do GTM, carregado só após o aceite; valor fora do formato `GTM-...` desliga |

## Estrutura

```
app/
  routes/          páginas (Início, Como funciona, Níveis, Perguntas frequentes, Termos,
                   Privacidade, 404) e rotas de recurso (sitemap.xml, robots.txt)
  conteudo/        todos os textos do site (fatos só do PRD do produto)
  componentes/     layout, seções, UI e banner de consentimento
  seo/             lista única de páginas, metadados, JSON-LD, sitemap e robots
  analytics/       preferência de consentimento, carga do GA4 e eventos
scripts/           pós-build: conferência do HTML e CSP com hashes para o nginx
docker/            nginx.conf e cabeçalhos de segurança
```

## Docker

```bash
docker build -t wabazsms-landing \
  --build-arg VITE_SITE_URL=https://sms.cronn.dev \
  --build-arg VITE_APP_URL=https://app.sms.cronn.dev \
  --build-arg VITE_GA4_ID=G-XXXXXXXXXX .
docker run --rm -p 8080:8080 wabazsms-landing
```

A imagem escuta na porta **8080** (nginx sem root), responde 404 real para caminhos
inexistentes e envia CSP, HSTS e demais cabeçalhos de segurança.

## Antes de publicar

- Textos de Termos de Uso e Política de Privacidade são rascunho para revisão jurídica.
- Com `VITE_GA4_ID` definido: conferir no Tag Assistant o consentimento negado por padrão,
  o carregamento só após o aceite e se a CSP não bloqueia nenhuma origem do GA4; marcar
  `clique_criar_conta` como evento principal na propriedade.
