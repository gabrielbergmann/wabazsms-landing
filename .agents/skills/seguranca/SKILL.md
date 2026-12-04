---
name: seguranca
description: >-
  Segurança do wabazsms-landing (site estático): cabeçalhos HTTP (CSP, HSTS,
  X-Content-Type-Options, Referrer-Policy, frame-ancestors, Permissions-Policy) no
  servidor de arquivos estáticos, scripts de terceiros só após consentimento, nenhum
  segredo no front (VITE_* são públicas), links externos com rel noopener noreferrer,
  sem HTML injetado e sem formulários sem decisão. Use ao configurar o servidor ou o
  Dockerfile, adicionar script, pixel, fonte ou iframe de terceiros, criar link
  externo, adicionar variável de ambiente ou formulário. Palavras-gatilho: CSP,
  cabeçalho, header, script externo, pixel, gtag, target blank, env, segredo, formulário.
---

# Segurança no wabazsms-landing

## Visão geral

O site não tem sessão nem dado do usuário, mas é a porta de entrada da marca: um
script de terceiro mal colocado vaza dado do visitante (LGPD) e uma página sem
cabeçalhos pode ser embutida em phishing. A meta é a mesma do produto: OWASP ASVS
nível 2 e cabeçalhos de segurança (RNF-08).

## Regras (faça)

- **Cabeçalhos no servidor estático da imagem Docker.** Configure-os no arquivo do
  servidor que a imagem usa (ver guia
  `../wabazsms-docs/guias/tecnologias/docker-easypanel.md`), não em `<meta>`.
  Conjunto mínimo:

  ```
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' <origens do GA4>;
    connect-src 'self' <origens do GA4>; img-src 'self' data: <origens do GA4>;
    style-src 'self'; font-src 'self'; frame-ancestors 'none'; base-uri 'self';
    form-action 'self'; object-src 'none'
  ```

  As origens exatas do GA4 vêm do guia
  `../wabazsms-docs/guias/tecnologias/ga4-consent-mode.md`. Confira o HSTS com
  `includeSubDomains` antes de ativar, porque o domínio `cronn.dev` tem outros
  subdomínios: `[NECESSITA CLARIFICAÇÃO: domínio do site comercial dentro de cronn.dev]`.

- **Script inline só com hash na CSP, ou em arquivo.** O HTML é pré-renderizado,
  então não há nonce por requisição. Prefira arquivo em `public/` ou módulo
  empacotado; se precisar de inline, calcule o hash no build.

- **Terceiros só depois do consentimento.** O GA4 (único terceiro previsto no PRD)
  só é injetado após o visitante aceitar (RF-SITE-02). Qualquer outro script, pixel,
  vídeo incorporado, chat ou fonte externa precisa de pedido explícito e passa pela
  mesma regra. Ver skill `analytics-consentimento`.

- **Fontes e imagens auto-hospedadas.** A fonte Inter do protótipo é servida pelo
  próprio site, sem chamar o Google Fonts (evita enviar IP do visitante a terceiro
  antes do consentimento).

- **`VITE_*` é público.** Pode conter o ID de medição do GA4 e a URL base do site;
  nunca chave de API, token ou senha. O site não tem segredo nenhum.

  ```ts
  // app/analytics/config.ts
  export const idMedicaoGa4 = import.meta.env.VITE_GA4_ID_MEDICAO; // público por natureza
  ```

- **Links externos com `rel`.** Todo link que abre em outra aba usa
  `rel="noopener noreferrer"`. Faça isso num componente único.

  ```tsx
  export function LinkExterno({ href, children }: { href: string; children: React.ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  }
  ```

  Links para o app (criar conta, entrar) abrem na mesma aba e não precisam de
  `target`.

- **Formulário só com decisão.** O PRD não prevê formulário no site (as chamadas
  levam ao app). Se pedirem contato ou lista de espera, pergunte antes: exige
  destino (API), Turnstile (guia
  `../wabazsms-docs/guias/integracoes/cloudflare-turnstile.md`), base legal LGPD e
  texto de privacidade.

## Anti-padrões (não faça)

- `dangerouslySetInnerHTML`, inclusive para JSON-LD: os dados estruturados saem
  pelo descritor `script:ld+json` do `meta` do React Router (skill `seo`).

  ```tsx
  // errado
  <div dangerouslySetInnerHTML={{ __html: conteudo.textoLivre }} />
  ```

- Colar snippet de terceiro direto no `root.tsx` (`<script src="https://...">`), seja
  GA, pixel ou widget.
- `target="_blank"` sem `rel`.
- Segredo em `.env` com prefixo `VITE_`, ou qualquer segredo no repositório.
- CSP com `'unsafe-inline'` ou `'unsafe-eval'` em `script-src` "para funcionar".
- Iframe de terceiro (mapa, vídeo) sem pedido e sem consentimento.

## Referências

- Constituição: `.agents/rules/AGENTS.md` (seções 4 e 7)
- PRD do produto: `../wabazsms-docs/prd.md` (Restrições, RF-SITE-02, RNF-08)
- Guias: `../wabazsms-docs/guias/tecnologias/docker-easypanel.md`,
  `../wabazsms-docs/guias/tecnologias/ga4-consent-mode.md`,
  `../wabazsms-docs/guias/tecnologias/vite.md`
- Skills relacionadas: `analytics-consentimento`, `seo`, `arquitetura`
