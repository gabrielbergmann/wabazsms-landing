---
name: arquitetura
description: >-
  Estrutura do wabazsms-landing (site comercial): React Router em modo framework com
  pré-renderização, pastas app/routes, app/componentes, app/conteudo e app/seo, lista
  única de rotas que alimenta o prerender e o sitemap, textos em arquivos de conteúdo
  e saída estática servida pelo Docker. Use ao criar ou mover página, rota, seção,
  componente, arquivo de conteúdo ou configuração de build. Palavras-gatilho: nova
  página, nova rota, prerender, routes.ts, react-router.config, onde colocar, conteúdo,
  seção, layout. Não use para metadados (seo) nem para textos comerciais (conversao).
---

# Arquitetura do wabazsms-landing

## Visão geral

O site é estático: cada rota vira um HTML pré-renderizado no build (RF-SITE-01),
servido por uma imagem Docker de arquivos estáticos. Não há API, banco nem sessão. A
estrutura separa **rota** (o que existe), **componente** (como aparece), **conteúdo**
(o que está escrito) e **SEO** (como os buscadores leem), para que mudar um texto não
exija mexer em JSX e para que nenhuma página fique sem metadados.

```
app/
  root.tsx                 # html lang="pt-BR", <Meta/>, <Links/>, fonte, banner de consentimento
  routes.ts                # declaração das rotas (gerada a partir de app/seo/rotas.ts)
  routes/                  # um módulo por página: loader estático, meta, componente
    inicio.tsx
  componentes/
    layout/                # Cabecalho, Rodape
    secoes/                # Hero, ComoFunciona, Niveis, PerguntasFrequentes, ChamadaFinal
    ui/                    # Botao, Cartao, Selo... (tokens do protótipo)
    consentimento/         # BannerConsentimento (skill analytics-consentimento)
  conteudo/                # textos e dados comerciais, um arquivo por página ou tema
    marca.ts               # nome do produto, empresa, links para o app
    inicio.ts
  seo/
    rotas.ts               # lista única de páginas publicadas
    metadados.ts           # montarMeta(): título, descrição, canônica, Open Graph
    dados-estruturados.ts  # JSON-LD schema.org
    config.ts              # URL base do site, nome, imagem social padrão
  analytics/               # carga do GA4 após consentimento e eventos
public/                    # robots.txt (ou gerado), imagens otimizadas, favicon
react-router.config.ts     # ssr: false + prerender a partir de app/seo/rotas.ts
```

## Regras (faça)

- **Lista única de páginas.** `app/seo/rotas.ts` é a fonte para `routes.ts`, para o
  `prerender` e para o sitemap. Página fora da lista não é publicada.

  ```ts
  // app/seo/rotas.ts
  export const paginasPublicadas = [
    { caminho: '/', arquivo: 'routes/inicio.tsx' },
    // demais páginas só depois de confirmadas (lista em aberto no PRD)
  ] as const;
  ```

  ```ts
  // react-router.config.ts
  import type { Config } from '@react-router/dev/config';
  import { paginasPublicadas } from './app/seo/rotas';

  export default {
    ssr: false,
    prerender: () => paginasPublicadas.map((p) => p.caminho),
  } satisfies Config;
  ```

  Detalhes da API de pré-renderização e da versão no guia
  `../wabazsms-docs/guias/tecnologias/react-router.md`.

- **A lista de páginas está em aberto.** O PRD traz
  `[NECESSITA CLARIFICAÇÃO: lista de páginas do site — sugestão: início, como funciona, preços, perguntas frequentes, termos e privacidade]`.
  Antes de criar uma página nova, confirme com o Gabriel. A página de preços **não**
  pode ser publicada enquanto os preços dos níveis estiverem em aberto
  (`.spec/prd.md`, Conteúdo comercial).

- **Rota fina: lê conteúdo, monta metadados, compõe seções.**

  ```tsx
  // app/routes/inicio.tsx
  import type { Route } from './+types/inicio';
  import { conteudoInicio } from '~/conteudo/inicio';
  import { montarMeta } from '~/seo/metadados';
  import { Hero } from '~/componentes/secoes/hero';
  import { ComoFunciona } from '~/componentes/secoes/como-funciona';

  export const meta: Route.MetaFunction = () => montarMeta(conteudoInicio.seo);

  export default function PaginaInicio() {
    return (
      <>
        <Hero {...conteudoInicio.hero} />
        <ComoFunciona {...conteudoInicio.comoFunciona} />
      </>
    );
  }
  ```

- **Texto mora em `app/conteudo/`, tipado.** Componentes recebem texto por props e
  não têm frase escrita dentro. Isso deixa toda a cópia comercial revisável num lugar
  e impede que um número inventado se esconda num JSX. O nome do produto é provisório
  (PRD: "WabazSMS (nome provisório)"), então ele aparece só em `conteudo/marca.ts`.

  ```ts
  // app/conteudo/marca.ts
  export const marca = {
    produto: 'WabazSMS',
    empresa: 'Cronn',
    urlCriarConta: '[NECESSITA CLARIFICAÇÃO: subdomínio do app em cronn.dev]',
  } as const;
  ```

  Enquanto um valor estiver em aberto, o build deve falhar se ele chegar a uma página
  publicada (teste que procura `NECESSITA CLARIFICAÇÃO` no HTML gerado).

- **Seções reutilizáveis em `componentes/secoes/`**, uma vez cada; páginas as
  compõem. Identidade visual igual à do app: tokens do protótipo (cores, fonte Inter,
  raios), ver `../wabazsms-app/.agents/skills/componentes-design/SKILL.md` para os
  valores e o guia `../wabazsms-docs/guias/tecnologias/tailwind-shadcn.md`.

- **Sem JavaScript desnecessário no cliente.** Seções são estáticas; interatividade
  só onde precisa (menu móvel, banner de consentimento, acordeão de perguntas).
  Nada de `clientLoader` buscando dado em tempo de execução.

- **Saída conferida.** Ao mudar rotas, metadados ou build, rode `pnpm build` e
  confira que cada caminho de `paginasPublicadas` gerou seu `index.html` com o
  conteúdo já no HTML (constituição, seção 6).

## Anti-padrões (não faça)

- Criar rota sem incluí-la em `app/seo/rotas.ts`: ela não é pré-renderizada nem
  entra no sitemap.
- Texto comercial dentro do componente.

  ```tsx
  // errado
  <h1>Números de WhatsApp com 99% de entrega</h1>
  ```

- Ligar `ssr: true` ou depender de servidor Node em produção; a imagem final serve
  arquivos estáticos.
- Buscar dado de API no navegador para montar a página (perde SEO e não há API para
  isso no escopo).
- Importar código do `wabazsms-app`. Os repositórios são separados (ADR-001); copie
  só os valores dos tokens.

## Referências

- Constituição: `.agents/rules/AGENTS.md`
- PRD técnico: `.spec/prd.md`
- PRD do produto: `../wabazsms-docs/prd.md` (RF-SITE-01 a 03, ADR-001)
- Guias: `../wabazsms-docs/guias/tecnologias/react-router.md`,
  `../wabazsms-docs/guias/tecnologias/vite.md`,
  `../wabazsms-docs/guias/tecnologias/docker-easypanel.md`
- Skills relacionadas: `seo`, `conversao`, `analytics-consentimento`, `convencoes`
