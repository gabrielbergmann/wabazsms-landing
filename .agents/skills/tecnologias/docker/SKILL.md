---
name: docker
description: >-
  Dockerfile multistage básico do wabazsms-landing: build com Node LTS e pnpm rodando
  react-router build com pré-renderização, e nginx servindo build/client com HTML por
  rota, página 404 com status correto e cache de assets. Use ao criar ou alterar
  Dockerfile, .dockerignore, configuração do nginx do site, ou ao investigar rota do site
  que dá 404, cai no fallback errado ou perde SEO após o deploy. Não use para deploy ou
  ação no EasyPanel (só com pedido explícito; ver guia docker-easypanel) nem para o app
  SPA (skill docker do wabazsms-app).
---

# Docker (site estático pré-renderizado)

## Visão geral

O site não tem servidor de aplicação: a imagem final é nginx servindo `build/client`,
onde cada página já é HTML pronto. Versões conferidas em 02/12/2026: Node 26 LTS
(26.14.0), pnpm 12.25.1, nginx estável 1.30.8, `react-router` 8.5.3.

## Regras (faça)

- Use dois estágios: build (Node + pnpm copiado da imagem oficial, `pnpm build`) e final
  (nginx só com `build/client`).

  ```dockerfile
  # syntax=docker/dockerfile:1
  FROM node:26-alpine AS build
  COPY --from=ghcr.io/pnpm/pnpm:12-alpine /opt/pnpm /opt/pnpm
  RUN for bin in pnpm pn pnpx pnx; do ln -s "/opt/pnpm/$bin" "/usr/local/bin/$bin"; done
  WORKDIR /app
  COPY package.json pnpm-lock.yaml ./
  # se existir pnpm-workspace.yaml, copie-o junto
  RUN --mount=type=cache,id=pnpm,target=/var/cache/pnpm \
      pnpm install --store-dir /var/cache/pnpm --frozen-lockfile
  COPY . .
  RUN pnpm build

  FROM nginx:1.30-alpine
  COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
  COPY --from=build /app/build/client /usr/share/nginx/html
  EXPOSE 80
  ```

- Configure o nginx para achar o HTML pré-renderizado da rota e responder **404 de
  verdade** com a página `/404` pré-renderizada — melhor para SEO que devolver 200 com o
  fallback.

  ```nginx
  server {
    listen 80;
    root /usr/share/nginx/html;

    location /assets/ {
      add_header Cache-Control "public, max-age=31536000, immutable";
      try_files $uri =404;
    }

    location / {
      try_files $uri $uri/index.html =404;
    }

    error_page 404 /404/index.html;
  }
  ```

- Mantenha `.dockerignore` com `node_modules`, `build`, `.git`, `coverage`, `.env*`.
- Antes de considerar pronto, confira no build: `build/client/index.html`,
  `build/client/<rota>/index.html` de cada página, os `.data` e `sitemap.xml`/`robots.txt`.
- Fixe a versão maior das imagens e atualize de propósito, conferindo a documentação.
- Variáveis `VITE_*` (por exemplo, o ID do Google Analytics) entram no build e são
  públicas; nunca segredo.

## Anti-padrões (não faça)

- Fallback de SPA para tudo (`try_files $uri /index.html`): URL inexistente volta 200
  com a página inicial e polui a indexação.

  ```nginx
  # errado para o site
  location / { try_files $uri /index.html; }
  ```

- `try_files $uri $uri/ ...` (com barra): o nginx redireciona para a URL com barra no fim
  e cria URL duplicada; use `$uri/index.html`.
- Servir com `react-router-serve` ou Node em produção: não há servidor com `ssr: false`.
- Copiar o projeto inteiro ou `node_modules` para a imagem final.
- Rodar `docker build`, `docker push` ou deploy no EasyPanel sem pedido explícito
  (constituição, seção 4).

## Referências

- Guia: `../wabazsms-docs/guias/tecnologias/docker-easypanel.md`
- Guia de pré-renderização: `../wabazsms-docs/guias/tecnologias/react-router.md` (B.6)
- Fontes: https://reactrouter.com/how-to/pre-rendering · https://pnpm.io/docker ·
  https://hub.docker.com/_/nginx · https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files ·
  https://nodejs.org/download/release/latest-v25.x/docs/api/corepack.html
- PRD: `../wabazsms-docs/prd.md` (Stack técnica — Infra, RF-SITE-01)
- Skills relacionadas: `.agents/skills/tecnologias/react-router-prerender/`,
  `.agents/skills/seo/`, `.agents/skills/tecnologias/vite/`
