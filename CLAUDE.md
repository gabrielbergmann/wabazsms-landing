# CLAUDE.md — wabazsms-landing

> Site comercial do WabazSMS: pré-renderizado, focado em SEO e conversão.
> Lido no início de toda sessão do Claude Code.

## Constituição

Siga **integralmente** as regras em [.agents/rules/AGENTS.md](.agents/rules/AGENTS.md).

## Contexto de produto

- PRD técnico deste repositório: [.spec/prd.md](.spec/prd.md)
- PRD do produto (fonte de verdade): `../wabazsms-docs/prd.md` (seção Site comercial)
- Protótipo visual: `../wabazsms-docs/prototipo/`
- Specs de feature: `.spec/specs/`
- Guias de referência: `../wabazsms-docs/guias/`

## Skills do projeto

| Skill | Quando carregar |
|---|---|
| `arquitetura` | Rotas, pré-renderização, componentes, pastas |
| `convencoes` | Nomes em português, arquivos, commits |
| `seguranca` | Cabeçalhos, scripts de terceiros, formulários |
| `seo` | Metadados, dados estruturados, sitemap, robots, Core Web Vitals |
| `analytics-consentimento` | GA4, Consent Mode v2, banner de cookies, eventos de conversão |
| `conversao` | Estrutura de página, chamadas para ação, textos comerciais |
| `tecnologias/*` | React Router com pré-renderização, Vite, Tailwind, Docker |

## Comandos

> Os scripts são criados pela spec de fundação. Até lá, os comandos não existem.

```bash
pnpm install    # instalar dependências
pnpm check      # format + lint + typecheck + testes unitários (obrigatório antes de concluir)
pnpm build      # gera o HTML pré-renderizado de todas as rotas
```

## Convenções não óbvias

- Prova social nunca é inventada (depoimento, cliente, avaliação, estatística de uso).
  Promessa forte (preço provisório, prazo, número) só com `// REVISAR ANTES DE PUBLICAR: Pnn`
  em `app/conteudo/` e a mesma linha em `CONTEUDO-A-REVISAR.md` (constituição, seção 3).
- O Google Analytics só carrega depois do consentimento.
