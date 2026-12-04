---
name: conversao
description: >-
  Estrutura e texto de páginas de alta conversão do wabazsms-landing: ordem das
  seções, chamada para ação para criar conta no app, tom premium e confiante,
  explicação dos níveis Bronze, Silver e Gold, promessas fortes permitidas só com
  marcação "REVISAR ANTES DE PUBLICAR" e lista em CONTEUDO-A-REVISAR.md, e proibição
  absoluta de prova social inventada (depoimento, cliente, avaliação, estatística de
  uso). Use ao escrever ou revisar título, subtítulo, seção, botão, chamada para ação,
  perguntas frequentes, preços ou qualquer texto comercial. Palavras-gatilho: copy,
  texto, headline, hero, CTA, criar conta, preços, planos, níveis, promessa, depoimento,
  prova social, benefícios, perguntas frequentes. Não use para metadados técnicos (seo).
---

# Conversão no wabazsms-landing

## Visão geral

O site existe para o visitante criar conta no app (HU10, RF-SITE-03). Converte quem é
concreto e confiante: mostra o produto funcionando, diz o preço, deixa as regras na mesa
e põe "Criar conta" sempre à mão. Desde 03/12/2026 (spec 002) promessas fortes são
permitidas **com marcação**; prova social inventada continua proibida.

## Tom de voz

- **Premium e confiante.** Frases curtas, concretas, sem exclamação. Autoridade técnica
  de produto SaaS de topo.
- **Língua de quem opera WhatsApp:** BM, WABA, verificação, chip, número banido, Meta,
  nome de exibição, janela, reserva.
- **Mostrar a dor e a saída:** o jeito antigo (um site por fornecedor, saldo espalhado,
  número sem SMS, código copiado à mão) contra o fluxo do WabazSMS.
- **Proibido o clichê de IA:** "revolucione", "potencialize", "solução completa",
  "em poucos cliques", "tudo o que você precisa", "eleve", "descubra", lista genérica de
  benefícios com ícone, adjetivo sem fato.

## Promessas fortes: permitidas se marcadas

Número, prazo, preço provisório das DPs, garantia de tempo ou de resultado além da regra
do PRD podem ir ao texto quando:

1. o valor ou a frase está num arquivo de `app/conteudo/`, com o comentário na linha de
   cima:

   ```ts
   // REVISAR ANTES DE PUBLICAR: P03 — preço provisório do DP-01 (exemplo do ambiente local)
   bronze: 900,
   ```

2. o mesmo `Pnn` está numa linha de `CONTEUDO-A-REVISAR.md` (raiz), com texto, arquivo,
   motivo e fonte.

O teste `app/conteudo/conteudo.spec.ts` compara os identificadores dos dois lados e
falha se divergirem. Valores e frases repetidos moram em `valores.ts` e `promessas.ts`
para serem marcados uma vez só.

**Nunca, nem marcado:** depoimento, nome ou logo de cliente, avaliação, estrela,
estatística de uso ("+2.000 empresas", "98% de entrega"), selo, parceria, "parceiro
oficial" da Meta, nome de fornecedor de números, "aprovação garantida", "sem risco de
banimento", "número permanente". Confiança vem de demonstração do produto, regra clara,
garantia de reserva devolvida, comparação com o jeito antigo, segurança e FAQ que
responde objeção.

## Fatos do PRD (não precisam de marcação)

| Tema | Fato | Origem |
|---|---|---|
| O que é | números virtuais de WhatsApp do Brasil para receber o código de verificação | Objetivo |
| Para quem | empresas, agências e pessoas físicas que operam WhatsApp | Personas |
| Níveis | Bronze: fornecedor mais barato, uma tentativa. Silver: mais barato, troca automática. Gold: maior taxa de entrega medida, opção premium, troca automática | RF-ROT-03 a 05 |
| Sem código, sem cobrança | sem código na janela, a reserva volta integralmente | HU02, RF-PED-05 |
| Código entregue | é venda concluída, mesmo que a Meta recuse ou bana o número | RF-PED-07 |
| Ativação na WABA | opcional; número adicionado e código confirmado automaticamente | RF-META-05 e 06 |
| Carteira | Pix de R$ 10,00 a R$ 2.000,00; saldo não expira e não é devolvido em dinheiro | RF-CAR-02, 07 |
| Equipe e segurança | perfis Admin, Operador, Financeiro; 2FA; auditoria; API com escopo; webhooks HMAC | RF-ORG-03, RF-AUT-08, RF-AUD-01, RF-API-* |
| Landing de verificação | 24 h R$ 15,00, 48 h R$ 20,00, 72 h R$ 25,00; não garante aprovação | RF-LP-02, 08 |

Valores provisórios das DPs (preço do DP-01, janela e tentativas do DP-02) e tudo o que
o PRD não garante (tempo de entrega, "grátis", "sem mensalidade") são promessas: marque.

## Estrutura da página Início (spec 002)

1. Hero: `<h1>` com o resultado e a regra de cobrança, subtítulo com o que é e para quem,
   "Criar conta" + secundário para os níveis, demonstração animada do pedido.
2. Faixa de confiança: só fatos do produto.
3. O jeito antigo × WabazSMS.
4. Como funciona em quatro passos, com miniaturas do app.
5. Níveis lado a lado com preço, tentativas e garantia; "Criar conta".
6. Ativação direto na WABA (diferencial).
7. Landing de verificação da BM com os três prazos.
8. Regras na mesa e segurança.
9. Perguntas de objeção (as mesmas da página de perguntas frequentes).
10. Chamada final forte.

## Regras (faça)

- **Uma chamada só, repetida:** `ChamadaCriarConta` (mesmo rótulo e destino, evento
  `clique_criar_conta` com `local`). Secundário: link interno ou "Entrar".
- **Texto só em `app/conteudo/`,** tipado; componentes sem frase.
- **Preço com contexto:** ao lado do preço, "o valor exato aparece no app antes da
  compra".
- **Escopo honesto:** só WhatsApp, só Brasil; nada de cartão, boleto, nota fiscal,
  devolução de saldo em dinheiro, aluguel longo, aumento de limite na Meta.

## Anti-padrões (não faça)

- Prova social fabricada:

  ```ts
  // errado, mesmo com marcação
  export const provaSocial = { clientes: '+2.000 empresas', taxaEntrega: '98%' };
  ```

- Promessa sem marcação ou marcação sem linha em `CONTEUDO-A-REVISAR.md`.
- Citar fornecedor (sms24h, ChipSMS, OnlineSim, SVN) ou sugerir vínculo oficial com a
  Meta ou o WhatsApp.
- Várias chamadas competindo (newsletter, falar com vendas) sem pedido.
- Esconder regra de cobrança em letra miúda.

## Referências

- Constituição: `.agents/rules/AGENTS.md` (seção 3)
- Spec 002: `.spec/specs/002-redesign-conversao.md` (ADR-001, ADR-002)
- Lista de revisão: `CONTEUDO-A-REVISAR.md`
- PRD do produto: `../wabazsms-docs/prd.md`
- Skills relacionadas: `analytics-consentimento`, `seo`, `arquitetura`
