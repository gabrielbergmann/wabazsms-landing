# Product

<!-- impeccable:product-schema 1 -->

> Registro do produto para o site comercial do WabazSMS. A fonte de verdade do produto é
> `../wabazsms-docs/prd.md`; este arquivo resume o que o design do site precisa saber.
> Confirmado com o Gabriel em 03/12/2026.

## Platform

web

## Users

Por ordem de prioridade (confirmado pelo Gabriel: "é todos, mas nessa escala"):

1. **Agências e gestores de BM.** Operam várias contas e BMs de clientes e compram números
   com frequência para verificar contas de WhatsApp e ativá-las em WABAs.
2. **Empresas que operam o próprio WhatsApp.** Time interno com BM própria, que precisa de
   números verificados e de controle de equipe e gastos.
3. **Pessoa física.** Precisa de um número de WhatsApp do Brasil para receber o código de
   verificação, sem chip físico.

Integradores (como o produto WABAZ) usam a API pública, mas não são o público do site.

## Product Purpose

Vender números virtuais de WhatsApp do Brasil para receber o código de verificação, em três
níveis de roteamento (Bronze, Silver e Gold), com o código na tela. Hoje quem opera WhatsApp
compra esses números em sites diferentes, sem garantia de entrega, sem integração com a Meta
e sem controle de equipe ou de gastos.

O site comercial existe para levar o visitante a criar conta no app. Sucesso é cadastro.

## Positioning

Os três diferenciais que o site destaca (confirmados pelo Gabriel):

1. **Só paga se o código chegar.** O valor fica reservado na carteira; sem código dentro da
   janela, a reserva volta (HU02, RF-PED-05).
2. **Ativa direto na WABA.** Com a BM conectada, o número entra na WABA e o código é
   confirmado sozinho, sem copiar e colar na Meta (HU03). Depende da permissão
   `whatsapp_business_messaging` no App Review da Meta (DP-12).
3. **Operação de equipe.** Organizações com perfis (Admin, Operador, Financeiro), carteira
   pré-paga por Pix, extrato, chaves de API e webhooks.

O roteamento entre vários fornecedores é verdade, mas não é diferencial de destaque.

## Operating Context

- Compra no app (`app.sms.cronn.dev`): escolhe o nível, paga da carteira, vê o número e o
  código na tela.
- BM e WABA da Meta, Embedded Signup, Business Manager.
- Carteira pré-paga com recarga por Pix (Mercado Pago).
- Landing de verificação temporária em `*.lp.cronn.dev` para apoiar a verificação da
  empresa na Meta.

## Capabilities and Constraints

- Só WhatsApp, só números do Brasil, só português do Brasil.
- Fora do escopo: outros serviços, outros países, aluguel longo, cartão ou boleto, nota
  fiscal, devolução de saldo em dinheiro.
- Site pré-renderizado (React Router em modo framework), CSP estrita sem `'unsafe-inline'`
  e sem atributo `style` no HTML, GA4 só após consentimento, orçamento de 150 KB gzip de
  JavaScript inicial na Início (ADR-014, ADR-019).
- Valores provisórios: preços (DP-01), tentativas e janela (DP-02) e novo SMS grátis (DP-03).
  Toda promessa forte fica marcada com `// REVISAR ANTES DE PUBLICAR: Pnn` e listada em
  `CONTEUDO-A-REVISAR.md`.

## Brand Commitments

- Nome: **WabazSMS, da Cronn**. O produto em destaque; a Cronn como a empresa por trás.
  O nome WabazSMS é provisório.
- Tom: premium e confiante (escolha do Gabriel em 03/12/2026).
- Frase de marca aprovada: "Números para quem opera WhatsApp." (opção C, sem "em escala").
  Desde a revisão de copy de 03/12/2026 ela fica impressa no cartão do hero; o h1 é
  "Código na tela. Só paga se chegar." (regra de cobrança, P08).
- Domínios: `sms.cronn.dev` (site), `app.sms.cronn.dev` (app).

## Evidence on Hand

- Nenhum depoimento, cliente, logo de cliente, avaliação ou estatística de uso existe.
  Prova social nunca é inventada, nem marcada.
- Nenhuma foto ou ilustração da marca. Ativos atuais: `public/favicon.svg` e
  `public/imagem-social.png`.
- Fatos de produto do PRD e as promessas marcadas em `CONTEUDO-A-REVISAR.md` (P01 a P14).

## Product Principles

1. Verdade antes de efeito: nenhum número, prazo ou prova que o produto não sustente.
2. O risco do cliente é o centro da venda: ele só paga se o código chegar.
3. Falar com quem opera: vocabulário de BM, WABA e verificação, sem explicar o óbvio.
4. Uma ação por página: criar conta no app.

## Accessibility & Inclusion

WCAG 2.2 nível AA (RNF-14 do PRD). Movimento respeita redução de movimento e tem pausa
(WCAG 2.2.2).
