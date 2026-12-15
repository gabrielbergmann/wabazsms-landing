# syntax=docker/dockerfile:1

# Estágio 1: build com Node LTS e pnpm (copiado da imagem oficial do pnpm, sem Corepack).
FROM node:26-alpine AS build
COPY --from=ghcr.io/pnpm/pnpm:12-alpine /opt/pnpm /opt/pnpm
RUN for bin in pnpm pn pnpx pnx; do ln -s "/opt/pnpm/$bin" "/usr/local/bin/$bin"; done
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm,target=/var/cache/pnpm \
    pnpm install --store-dir /var/cache/pnpm --frozen-lockfile
COPY . .
# Variáveis públicas, embutidas no HTML e no JavaScript no momento do build (nunca segredo).
ARG VITE_SITE_URL
ARG VITE_APP_URL
ARG VITE_GA4_ID
ARG VITE_GTM_ID
RUN pnpm build

# Estágio 2: nginx sem root servindo só os arquivos estáticos.
FROM nginx/nginx-unprivileged:1.30-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/cabecalhos-seguranca.conf /etc/nginx/snippets/cabecalhos-seguranca.conf
COPY --from=build /app/build/nginx/csp.conf /etc/nginx/snippets/csp.conf
COPY --from=build /app/build/client /usr/share/nginx/html
EXPOSE 8080
