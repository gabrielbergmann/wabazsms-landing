# Spec 002 — Redesign do site comercial para conversão

> Spec de feature (Spec-Driven Development). Deriva do PRD do produto
> (`../wabazsms-docs/prd.md`: Objetivo, HU10, RF-SITE-01 a 03, RF-PED-*, RF-ROT-03 a 05,
> RF-META-05 e 06, RF-LP-02 e 08, DP-01, DP-02, DP-07, DP-11, DP-12), do PRD técnico deste
> repositório (`.spec/prd.md`) e da spec 001 (site comercial), que esta spec refaz no visual,
> no texto e no movimento. Escrita sem rodadas de perguntas: o Gabriel reprovou o site da
> spec 001 em 03/12/2026 ("não vende, os textos são porcos, os itens são básicos, tá muito
> básica, bem carinha de feito por IA, não tem nada personalizado, não tem motion, transição,
> não tem conversão, FRACA") e respondeu as perguntas de direção (tom premium e confiante,
> promessas fortes liberadas com marcação, visual claro premium). Cada decisão tomada sem ele
> está registrada como ADR.

| Campo | Valor |
|-------|-------|
| ID | 002 |
| Slug | `redesign-conversao` |
| Status | Concluída |
| Criada em | 2026-12-03 |
| Atualizada em | 2026-12-03 |
| Responsável | Gabriel (produto) · agente de IA (redação e implementação) |

## Objetivo

Transformar o site comercial numa página que vende: o visitante que opera WhatsApp entende
em segundos o que o WabazSMS faz, vê um pedido acontecer, confia nas regras e clica em
"Criar conta" (HU10, RF-SITE-03). Métrica principal: taxa de cliques em "Criar conta" por
visita (evento `clique_criar_conta`, já medido pela spec 001).

## Contexto

A spec 001 entregou a fundação técnica correta (pré-renderização, SEO, CSP com hashes,
consentimento LGPD, GA4), mas o site ficou genérico: grade de cartões com ícone, textos
neutros demais, nenhuma demonstração do produto, nenhum movimento. A regra de conteúdo da
spec 001 (ADR-008: só fatos do PRD, sem preço nem prazo) impedia promessas que vendem.
Em 03/12/2026 o Gabriel mudou a regra: promessas fortes, números, prazos e os preços
provisórios do DP-01 podem aparecer, desde que cada um fique marcado para revisão antes de
publicar. Continua proibido fabricar prova social (depoimento, cliente, logo, avaliação,
estatística de uso). Esta spec reescreve o conteúdo, as seções e o movimento sobre a mesma
fundação; rotas, SEO, consentimento, CSP e Docker da spec 001 continuam valendo.

## Escopo

**Dentro do escopo**
- Nova estrutura da página Início, nesta ordem: hero com demonstração animada do pedido;
  faixa de confiança; a dor (o jeito antigo); como funciona em passos; níveis com
  comparação e preço; BMs conectadas; ativação direto na WABA; landing de verificação;
  regras e equipe; perguntas de objeção; chamada final (ADR-012).
- Reescrita das páginas Como funciona, Níveis e Perguntas frequentes no mesmo padrão visual
  e de texto. Termos e Privacidade só ganham o novo visual de cabeçalho; o texto continua
  rascunho jurídico da spec 001.
- Copy nova em tom premium e confiante, com a linguagem de quem opera WhatsApp (BM, WABA,
  verificação, chip, número banido, Meta).
- Promessas fortes marcadas no código (`// REVISAR ANTES DE PUBLICAR: <motivo>`) e listadas
  em `CONTEUDO-A-REVISAR.md`, com teste que mantém as duas listas iguais.
- Movimento: entrada ao rolar, microinterações em botões e cartões, transição entre páginas,
  demonstração animada do hero, tudo desligado com `prefers-reduced-motion`.
- Componentes visuais próprios em HTML/CSS/SVG (mockups do app, diagramas), sem imagem
  bitmap nova.
- Atualização da constituição (`.agents/rules/AGENTS.md`) e da skill `conversao` com a
  regra nova.

**Fora do escopo**
- Depoimentos, nomes ou logos de clientes, avaliações, estrelas, contadores de uso e
  qualquer estatística de uso (continua proibido, mesmo marcado).
- Páginas novas (preços, blog, contato), formulário, chat, newsletter, vídeo.
- Biblioteca de animação, biblioteca de componentes, fonte nova, tema escuro.
- Mudança nas rotas, no SEO técnico, no consentimento, no GA4, na CSP, no nginx e no
  Dockerfile da spec 001 (só o necessário para o movimento caber na CSP atual).
- Alterar tokens existentes do app (`--cor-*`, `--raio*`, `--sombra-pop`).
- Texto jurídico final de Termos e Privacidade.
- Publicação: deploy, build da imagem e revisão das promessas são do Gabriel.

## Histórias de usuário

- **HU01** — Como operador de WhatsApp que chega ao site, quero ver um pedido acontecendo
  (nível, número, espera, código), para entender o produto sem ler um parágrafo.
- **HU02** — Como visitante desconfiado, quero ver as regras de cobrança, o preço e o que
  cada nível garante logo de cara, para confiar sem precisar de prova de terceiros.
- **HU03** — Como operador que já sofreu com sites de número, quero reconhecer a minha dor
  e ver o que muda, para decidir trocar de ferramenta.
- **HU04** — Como Admin com BM, quero saber que o número pode entrar direto na WABA, para
  ver o diferencial frente aos sites de número comuns.
- **HU05** — Como visitante convencido, quero um "Criar conta" forte e sempre à mão, para
  começar sem procurar.
- **HU06** — Como visitante sensível a movimento, quero que as animações respeitem a minha
  preferência do sistema e possam ser pausadas, para navegar sem desconforto.
- **HU07** — Como Gabriel, quero cada promessa forte marcada e listada num lugar só, para
  revisar tudo antes de publicar.

## Atores / Personas

| Ator | Papel nesta feature |
|------|---------------------|
| Visitante (operador de WhatsApp, agência, pessoa física) | Lê, vê a demonstração, clica em "Criar conta". |
| Visitante com redução de movimento | Recebe o site sem animação, com a demonstração no quadro final. |
| Gabriel / Miguel | Revisam `CONTEUDO-A-REVISAR.md` antes de publicar. |
| Google Analytics 4 | Recebe `clique_criar_conta` com o local do botão (após consentimento). |

## Requisitos Funcionais (EARS)

**Página Início**
- **RF01** (HU01–HU05) — A página Início DEVE apresentar, nesta ordem: hero; faixa de
  confiança; o jeito antigo; como funciona; níveis; BMs conectadas; ativação na WABA;
  landing de verificação; regras e equipe; perguntas de objeção; chamada final (ADR-012).
  _(ubíquo)_
- **RF02** (HU01, HU05) — O hero DEVE ter um `<h1>` que diga o resultado e a regra de
  cobrança ("código na tela" e "só paga se chegar"), um subtítulo com o que o produto é e
  para quem, o botão principal "Criar conta", um botão secundário para os níveis e a
  demonstração animada do pedido. _(ubíquo)_
- **RF03** (HU01) — A demonstração DEVE percorrer, em ciclo, as etapas: nível escolhido →
  número aparece → contagem da janela → código chega → "Venda concluída", com um indicador
  da etapa atual. _(ubíquo)_
- **RF04** (HU06) — QUANDO o visitante acionar o botão de pausa da demonstração, ela DEVE
  parar na etapa atual e o botão DEVE passar a "Retomar"; QUANDO a demonstração sair da
  tela ou a aba ficar oculta, ela DEVE parar de avançar. _(evento)_
- **RF05** (HU06) — ENQUANTO o sistema do visitante pedir redução de movimento, a
  demonstração DEVE mostrar o quadro final estático, sem ciclo. _(estado)_
- **RF06** (HU02) — A faixa de confiança DEVE mostrar só fatos e regras do produto (número
  de fornecedores roteados, níveis, valor cobrado sem código, recarga mínima) e NÃO DEVE
  mostrar depoimento, cliente, logo, avaliação ou estatística de uso. _(ubíquo)_
- **RF07** (HU03) — A seção "o jeito antigo" DEVE contrapor a compra em vários sites (saldo
  espalhado, número sem SMS, código copiado à mão, gasto sem controle) ao fluxo do
  WabazSMS, item por item. _(ubíquo)_
- **RF08** (HU01) — A seção de passos DEVE mostrar quatro passos (recarga por Pix, nível,
  número, código), cada um com uma miniatura da tela do app. _(ubíquo)_
- **RF09** (HU02) — A seção de níveis DEVE mostrar Bronze, Silver e Gold lado a lado, com
  preço provisório do DP-01 marcado, estratégia de escolha do fornecedor, número de
  tentativas do DP-02 marcado, o que o nível garante e um botão "Criar conta". _(ubíquo)_
- **RF10** (HU04) — A seção de ativação na WABA DEVE mostrar o fluxo automático (número
  adicionado, SMS pedido à Meta, código capturado, código confirmado, número registrado com
  PIN) e deixar claro que a ativação é opcional e que comprar número não exige BM.
  _(ubíquo)_
- **RF11** (HU02) — A seção da landing de verificação, na Início e em Como funciona, DEVE mostrar 24 h por R$ 15,00, 48 h
  por R$ 20,00 e 72 h por R$ 25,00 (RF-LP-02) e o aviso de que a aprovação é decisão da
  Meta (RF-LP-08). _(ubíquo)_
- **RF12** (HU02) — A seção de regras DEVE listar: sem código, sem cobrança; código
  entregue é venda concluída (RF-PED-07); saldo não expira e não é devolvido em dinheiro
  (RF-CAR-07); só WhatsApp e só Brasil; e os controles de segurança (2FA, perfis,
  auditoria, Pix confirmado, API com escopo, webhooks assinados). _(ubíquo)_
- **RF13** (HU02) — A página Início DEVE responder às objeções (código que não chega,
  banimento depois do código, BM obrigatória, preço, número permanente, saldo) com
  perguntas que existem na página Perguntas frequentes. _(ubíquo)_
- **RF14** (HU05) — A chamada final DEVE repetir "Criar conta" e oferecer "Entrar".
  _(ubíquo)_

**Outras páginas**
- **RF15** (HU02) — As páginas Como funciona, Níveis e Perguntas frequentes DEVEM usar o
  mesmo cabeçalho de página, a mesma copy e os mesmos componentes visuais da Início; a
  página Níveis DEVE ter a tabela de comparação com preço e tentativas marcados e um guia
  "qual nível escolher". _(ubíquo)_
- **RF16** — As páginas Termos de Uso e Política de Privacidade DEVEM manter o texto e o
  aviso "Rascunho para revisão jurídica" da spec 001. _(ubíquo)_

**Conteúdo e promessas**
- **RF17** (HU07) — Toda promessa forte (número, prazo, preço provisório, garantia de tempo
  ou de resultado além da regra do PRD) DEVE estar num arquivo de `app/conteudo/` precedida
  do comentário `// REVISAR ANTES DE PUBLICAR: Pnn — <motivo>` e DEVE constar com o mesmo
  identificador `Pnn` em `CONTEUDO-A-REVISAR.md`. _(ubíquo)_
- **RF18** (HU07) — SE um identificador marcado no código não estiver na lista, ou se a
  lista tiver um identificador que não existe no código, ENTÃO o `pnpm check` DEVE falhar.
  _(indesejado)_
- **RF19** (HU02) — O conteúdo NÃO DEVE conter depoimento, cliente, logo, avaliação,
  estrela, estatística de uso, nome de fornecedor de números, vínculo oficial com a Meta
  nem promessa de aprovação pela Meta; SE contiver, ENTÃO o `pnpm check` DEVE falhar.
  _(ubíquo / indesejado)_

**Movimento**
- **RF20** (HU01) — QUANDO um bloco marcado para revelar entrar na tela pela primeira vez, o
  site DEVE animá-lo (opacidade e deslocamento) uma única vez; blocos já visíveis na
  carga NÃO DEVEM piscar nem sumir. _(evento)_
- **RF21** (HU05) — Botões e cartões interativos DEVEM ter resposta visual ao passar o
  ponteiro, ao focar e ao pressionar. _(ubíquo)_
- **RF22** (HU01) — QUANDO o visitante navegar entre páginas do site, a troca DEVE usar a
  transição de visualização do navegador (View Transitions) onde houver suporte, com o
  cabeçalho parado; sem suporte, a navegação DEVE funcionar sem transição. _(evento /
  opcional)_
- **RF23** (HU06) — ENQUANTO o sistema do visitante pedir redução de movimento, o site NÃO
  DEVE executar animação de entrada, ciclo, deslocamento contínuo nem transição entre
  páginas. _(estado)_

**Métricas e plataforma**
- **RF24** (HU05) — QUANDO o visitante clicar em qualquer "Criar conta", o site DEVE
  registrar `clique_criar_conta` com o `local` do botão (cabeçalho, menu móvel, hero,
  níveis, página de níveis, como funciona, chamada final, rodapé). _(evento)_
- **RF25** — Toda página DEVE continuar pré-renderizada com o conteúdo completo no HTML, e
  o HTML gerado NÃO DEVE conter atributo `style` nem script inline novo que a CSP da spec
  001 não cubra. _(ubíquo)_

## Requisitos Não-Funcionais

- **RNF01 (desempenho)** — Página Início com até 150 KB de JavaScript inicial comprimido
  (gzip) e CSS único até 30 KB comprimido (mesmo orçamento da spec 001); animações só com
  `transform`, `opacity` e `clip-path`; demonstração com altura fixa (CLS ≤ 0,1); LCP de
  texto (o `<h1>`), meta LCP ≤ 2,5 s e INP ≤ 200 ms no percentil 75.
- **RNF02 (acessibilidade)** — WCAG 2.2 AA: contraste ≥ 4,5:1 no texto essencial; controle
  de pausa na demonstração (critério 2.2.2); conteúdo decorativo com `aria-hidden` e
  demonstração descrita por texto; foco visível; `prefers-reduced-motion` respeitado em
  CSS e em JavaScript.
- **RNF03 (segurança)** — CSP da spec 001 sem afrouxar: nada de `'unsafe-inline'` em
  `script-src` ou `style-src`; nenhuma origem de terceiros nova.
- **RNF04 (qualidade)** — `pnpm check` verde, cobertura ≥ 80%; `pnpm build` gera e confere
  todas as páginas.
- **RNF05 (responsivo)** — Sem rolagem horizontal de 360 px a 1440 px; demonstração e
  mockups legíveis em 375 px.

## Design técnico

**Estrutura.** Continua a da spec 001 (rota fina → seções → conteúdo tipado). Novos
componentes em `app/componentes/secoes/` (hero com demonstração, faixa de fatos, jeito
antigo, passos com miniaturas, níveis, ativação WABA com diagrama, landing com mockup de
navegador, regras e segurança com registro de auditoria ilustrativo, perguntas, chamada
final, cabeçalho de página) e em `app/componentes/ui/` (revelar, moldura de janela).
Componentes de seção sem frase escrita dentro: todo texto vem de `app/conteudo/`.

**Conteúdo.** `app/conteudo/valores.ts` concentra os números (recarga, landing, preços
provisórios do DP-01, tentativas do DP-02, janela, fornecedores); `app/conteudo/promessas.ts`
concentra as frases de promessa repetidas em várias páginas. Cada valor ou frase forte tem
o comentário de revisão com identificador `Pnn`. `CONTEUDO-A-REVISAR.md` na raiz lista
cada `Pnn` com o texto, o arquivo, o motivo e a fonte. O teste de conteúdo lê os arquivos
de `app/conteudo/` e o Markdown e compara os conjuntos de identificadores.

**Movimento** (sem biblioteca, ADR-003):
- Revelar ao rolar: um único observador (`IntersectionObserver`) montado no layout. Na
  hidratação, marca como ocultos só os blocos `data-revelar` abaixo da dobra e revela cada
  um ao entrar na tela, uma vez. Atraso escalonado por classe utilitária. Sem JavaScript ou
  com redução de movimento, nada é ocultado.
- Demonstração do hero: componente com máquina de etapas (temporizador por etapa), pausa
  manual, pausa fora da tela e com aba oculta; quadro final estático com redução de
  movimento. O HTML pré-renderizado traz a primeira etapa completa.
- Transição entre páginas: componente `<ViewTransition default="pagina">` do React 19.3 em
  volta do conteúdo e do rodapé, no layout (o React Router faz a navegação dentro de
  `startTransition`, e o React chama `document.startViewTransition`), e
  `@view-transition { navigation: auto; }` para navegação entre documentos; cabeçalho com
  `view-transition-name` próprio.
- CSS: keyframes e utilitários em `app/app.css` (`@theme`/`@utility`), tudo dentro de
  `@media (prefers-reduced-motion: no-preference)`; efeitos ligados à rolagem (borda do
  cabeçalho, linha de progresso dos passos) só sob `@supports (animation-timeline: …)`.

**Visual.** Base clara do app (Inter, neutros quentes, verde `#0f7a52`), tipografia grande
(h1 até 72 px no desktop, tracking negativo), muito respiro, profundidade com sombras em
camadas, bordas finas e gradientes suaves de verde; tokens exclusivos do site em bloco
separado de `tokens.css` (ADR-007).

### Contratos (API / dados)

Não há API nem banco. Contratos do site:

| Item | Valor |
|---|---|
| Marcador de promessa | Comentário `// REVISAR ANTES DE PUBLICAR: Pnn — <motivo>` na linha anterior ao valor ou à frase, em `app/conteudo/*.ts` |
| Lista de revisão | `CONTEUDO-A-REVISAR.md`, uma linha de tabela por `Pnn` (identificador, texto publicado, arquivo, motivo, fonte) |
| Atributo de revelar | `data-revelar` no elemento; o script o troca para `oculto` e depois `visivel` |
| Evento GA4 | `clique_criar_conta { local }` com `local` ∈ `cabecalho`, `menu_movel`, `hero`, `niveis`, `pagina_niveis`, `como_funciona`, `chamada_final`, `rodape`; `clique_entrar { local }` com `cabecalho`, `menu_movel`, `chamada_final`, `rodape` |
| Preços provisórios (DP-01) | Bronze R$ 9,00, Silver R$ 13,00, Gold R$ 19,00 (marcados) |
| Tentativas (DP-02) | Bronze 1, Silver até 2, Gold até 3; janela de 20 minutos (marcados) |

### Integrações externas

Nenhuma nova. GA4 continua como na spec 001.

## Dependências

- Spec 001 (fundação, rotas, SEO, consentimento, CSP, preview como nginx).
- PRD do produto (fatos) e decisões provisórias DP-01, DP-02, DP-11, DP-12.
- Nenhum pacote novo.

## Decisões técnicas (ADRs)

### ADR-001 — Promessas fortes permitidas só com marcação e lista única (atende: RF17, RF18, RF19)
- **Contexto:** o Gabriel liberou promessas fortes desde que marcadas para revisão; a
  constituição (seção 3) e a skill `conversao` proibiam.
- **Decisão:** comentário `// REVISAR ANTES DE PUBLICAR: Pnn — <motivo>` antes de cada
  promessa em `app/conteudo/`, lista em `CONTEUDO-A-REVISAR.md` e teste que compara os
  identificadores dos dois lados. Valores repetidos (preços, tentativas, fornecedores) e
  frases repetidas ficam num só lugar (`valores.ts`, `promessas.ts`) e são reutilizados,
  para que cada promessa seja marcada uma vez. Prova social inventada continua proibida e o
  teste de conteúdo continua barrando depoimento, estrelas, "clientes", nome de fornecedor,
  vínculo oficial e aprovação garantida.
- **Motivo:** o comentário some do HTML (não vaza para o visitante) e a lista dá ao Gabriel
  um único lugar de revisão; o teste impede marcação esquecida. Alternativas descartadas:
  marcação visível na página (polui o site em revisão), variável de build que esconde as
  promessas (dobra o conteúdo e o teste de cada página).
- **Consequências:** a regra "sem promessa" do ADR-008 da spec 001 fica substituída por
  esta; constituição e skill `conversao` atualizadas.

### ADR-002 — Preços do DP-01 e tentativas do DP-02 publicados como provisórios (atende: RF09, RF15)
- **Contexto:** a spec 001 (RF03) proibia preço, janela e tentativas na página Níveis; o
  Gabriel pediu "preço a partir de R$ 9" com os preços provisórios do DP-01.
- **Decisão:** preços (R$ 9, 13 e 19), tentativas (1, até 2, até 3) e janela de 20 minutos
  em `valores.ts`, marcados (P-preço, P-tentativas, P-janela), formatados por
  `formatarDinheiro`; a página diz que o valor exato aparece no app antes da compra.
- **Motivo:** preço visível converte; a frase do app continua verdadeira mesmo que o
  Super Admin mude o valor. Alternativa descartada: "a partir de" sem os três preços
  (esconde o Gold, que é o nível de maior valor).
- **Consequências:** o RF03 e o critério correspondente da spec 001 ficam substituídos;
  publicar exige que o DP-01 e o DP-02 virem valores comerciais ou que a lista seja
  revisada.

### ADR-003 — Movimento sem biblioteca: CSS e APIs nativas (atende: RF03, RF20–RF23, RNF01)
- **Contexto:** o pedido aceita biblioteca (ex.: `motion`) com ADR; a skill `tailwind`
  proíbe biblioteca de animação sem pedido; o orçamento de JavaScript é de 150 KB.
- **Decisão:** nenhuma dependência nova. Revelar ao rolar com `IntersectionObserver`;
  microinterações e etapas da demonstração com transições CSS; transição entre páginas com
  View Transitions (componente `<ViewTransition>` do React 19.3 e `@view-transition`; a prop
  `viewTransition` do React Router 8.5.3 está marcada como obsoleta nos tipos instalados); efeitos ligados à rolagem com `animation-timeline` sob `@supports`.
- **Motivo:** tudo o que o site anima é opacidade, deslocamento e corte, que CSS faz sem
  custo de JavaScript; o orçamento da spec 001 continua valendo, sem ADR de aumento.
  Alternativas descartadas: `motion` (dezenas de KB para efeitos que o CSS faz), GSAP
  (licença e peso), animação ligada à rolagem para tudo (reverte ao subir a página e não
  funciona em todo navegador).
- **Consequências:** navegadores sem View Transitions ou sem `animation-timeline` recebem o
  site sem esses efeitos, com o mesmo conteúdo.

### ADR-004 — Revelar só abaixo da dobra, uma vez, sem esconder conteúdo do HTML (atende: RF20, RF23, RF25)
- **Contexto:** esconder blocos no HTML pré-renderizado prejudica quem não executa
  JavaScript e faz o conteúdo da primeira tela piscar na hidratação.
- **Decisão:** o HTML sai com tudo visível. Depois da hidratação, um efeito no layout
  marca como `oculto` só os blocos cujo topo está abaixo da altura da janela e os revela
  ao entrar na tela; refaz a busca a cada troca de página; não faz nada com redução de
  movimento ou sem `IntersectionObserver`.
- **Motivo:** progressivo e sem piscar. Alternativas descartadas: classe no `<html>` por
  script inline (mais um hash na CSP e pisca acima da dobra), `animation-timeline: view()`
  para tudo (sem suporte em todos os navegadores e reverte ao subir).
- **Consequências:** um bloco que já passou da tela quando a hidratação termina aparece sem
  animação.

### ADR-005 — Demonstração do hero em React com pausa e quadro final (atende: RF02–RF05, RNF02)
- **Contexto:** a demonstração precisa de contagem, troca de etapas e pausa (WCAG 2.2.2,
  movimento automático com mais de 5 segundos).
- **Decisão:** componente com estado de etapa e temporizador por etapa; a contagem da
  janela é derivada da etapa e do tempo dentro dela; pausa manual com botão rotulado; pausa
  automática fora da tela (`IntersectionObserver`) e com a aba oculta
  (`visibilitychange`); com redução de movimento mostra o quadro final, sem ciclo. Altura
  fixa: todas as etapas desenhadas na mesma área, alternadas por opacidade e deslocamento.
  A figura é descrita por um rótulo de texto e as partes animadas ficam fora da árvore de
  acessibilidade. Número e código exibidos são fictícios e parcialmente mascarados.
- **Motivo:** controle preciso da sequência, testável com temporizadores falsos.
  Alternativas descartadas: animação só com CSS (sem pausa por botão sem JavaScript
  extra, contagem frágil), vídeo ou GIF (peso, bitmap, sem pausa acessível por padrão).
- **Consequências:** sem JavaScript, a demonstração fica na primeira etapa.

### ADR-006 — Transição entre páginas com View Transitions e cabeçalho fixo (atende: RF22, RF23)
- **Decisão:** `<ViewTransition default="pagina">` do React em volta de `<main>` e do
  rodapé, no `LayoutSite`; CSS em `::view-transition-old(.pagina)` e
  `::view-transition-new(.pagina)` com saída curta e entrada com leve deslocamento; o cabeçalho tem `view-transition-name`
  próprio e não anima; `@view-transition { navigation: auto; }` cobre a navegação entre
  documentos (antes da hidratação); tudo sem animação com redução de movimento.
- **Motivo:** API nativa, sem JavaScript extra. A prop `viewTransition` do React Router
  8.5.3 está obsoleta (o lint `no-deprecated` barra) e o guia de migração indica o
  componente do React. Alternativa descartada: animação de rota com estado próprio (atrasa
  a navegação e duplica o roteador).
- **Consequências:** se a aba fica oculta no meio da troca, o navegador aborta a transição
  e registra `InvalidStateError` no console; a navegação acontece do mesmo jeito.

### ADR-007 — Tokens exclusivos do site em bloco separado (atende: RNF01, RNF02)
- **Contexto:** o visual premium precisa de sombras em camadas, um verde mais escuro para
  gradiente de texto e brilho do botão; a skill `tailwind` pede os mesmos tokens do app e
  proíbe valor solto.
- **Decisão:** os tokens do app ficam intocados; um bloco "tokens exclusivos do site" em
  `tokens.css` acrescenta nomes novos (`--cor-destaque-forte`, `--cor-destaque-borda`,
  `--sombra-cartao`, `--sombra-elevada`, `--sombra-destaque`, `--raio-xl`) usados só no
  site, expostos ao Tailwind por `@theme inline`.
- **Motivo:** nenhum token do app muda de valor; nada de cor solta nos componentes.
  Alternativa descartada: alterar tokens do app (exigiria mudar o `wabazsms-app` na mesma
  tarefa, fora do escopo).

### ADR-008 — Nenhum estilo inline para caber na CSP (atende: RF25, RNF03)
- **Contexto:** a CSP da spec 001 tem `style-src 'self'`, que bloqueia atributos `style`
  no HTML pré-renderizado.
- **Decisão:** nenhum componente usa a prop `style`; atrasos escalonados, larguras de
  progresso e variações vêm de classes completas em mapa; a conferência do build ganha a
  verificação de que nenhum HTML tem atributo `style`.
- **Motivo:** manter a CSP estrita. Alternativa descartada: `'unsafe-inline'` em
  `style-src` (afrouxa a política).

### ADR-009 — Novos locais do evento de conversão (atende: RF24)
- **Decisão:** `clique_criar_conta` ganha o local `como_funciona`; `clique_entrar` ganha
  `chamada_final`. Os demais locais da spec 001 continuam.
- **Motivo:** medir a conversão por posição na página sem evento novo.

### ADR-010 — Listas sem ícone decorativo e grades que não estouram no celular (atende: RNF02, RNF05)
- **Contexto:** na revisão no navegador, as listas de segurança e de equipe com ícone em
  quadrado verde pareciam modelo pronto (o que o Gabriel reprovou), e grades de uma coluna
  cresciam além da tela de 375 px por causa do conteúdo mínimo dos filhos.
- **Decisão:** segurança vira lista de definição (título e texto, com divisórias) e equipe
  vira lista numerada; o componente de ícone foi removido. Grades de uma coluna com filhos
  largos usam `grid-cols-[minmax(0,1fr)]`; brilhos decorativos ficam dentro de quem corta
  (`overflow-hidden`).
- **Motivo:** tipografia e divisórias carregam a informação sem enfeite genérico; a
  largura do celular passa a mandar no layout.
- **Consequências:** nenhuma; textos e ordem iguais.

### ADR-011 — Revisão de posicionamento e copy (atende: RF01, RF02, RF11)
- **Contexto:** em 03/12/2026, uma análise da copy mostrou que o hero não dizia a regra de
  cobrança (contrariando o RF02), que a primeira dobra destacava promessas não confirmadas
  (P06, P07), que os níveis falavam em "garantia" e urgência sem SLA, e que a Início
  vendia ofertas demais (landing de verificação, detalhes de API e segurança).
- **Decisão:** o h1 passa a ser "Código na tela. Só paga se chegar." (P08), e a frase de
  marca "Números para quem opera WhatsApp" fica no microtexto do cartão. "Garantia" sai dos
  níveis em favor do mecanismo (roteamento e tentativas). A landing de verificação vai para
  Como funciona, e o bloco de equipe da Início fica compacto, sem HMAC nem lista de IPs.
  "4 fornecedores" (P02), "Criar conta é grátis" (P06) e "Sem mensalidade" (P07) saem da
  página e ficam definidos sem uso, para decisão do Gabriel. Pedido do Gabriel: "só faz".
- **Motivo:** a regra de cobrança é o diferencial central (PRODUCT.md); uma oferta por
  página; promessa provisória não aparece como fato.
- **Consequências:** a ordem da Início muda (RF01) e o teste de ordem foi ajustado; a
  Início não mostra mais os preços da landing. Os preços dos níveis (P03) seguem na página
  até a confirmação do DP-01.

### ADR-012 — BMs e site de verificação demonstrados na Início (atende: RF01, RF10, RF11)
- **Contexto:** depois da ADR-011, o Gabriel avaliou que conectar as BMs e os sites de
  verificação ficaram sem destaque, e que essas frentes também vendem para quem opera BM.
- **Decisão:** nova seção "BMs conectadas" (antes da ativação na WABA, na Início e em Como
  funciona), com a tela do app: BMs pelo Embedded Signup, WABAs, limite de mensagens,
  qualidade, números e uma BM pedindo reautorização (RF-META-01, 03 e 08 do PRD; DP-11 e
  DP-22). A landing de verificação volta para a Início, depois da ativação na WABA, e
  continua em Como funciona. Nomes da maquete são fictícios e genéricos ("Sua Agência").
- **Motivo:** as três frentes de quem opera BM (conectar, ativar, verificar a empresa)
  aparecem demonstradas, com a tela do produto, e não só descritas.
- **Consequências:** a ordem do RF01 muda de novo e o teste de ordem foi ajustado. A Início
  fica mais longa; a seção de BMs depende do App Review da Meta (P10).

## Riscos e trade-offs

- Promessas marcadas podem ir ao ar sem revisão → lista única na raiz, citada no README e
  no relatório; teste que impede marcação esquecida.
- Preço provisório publicado pode divergir do preço do painel → frase "o valor exato
  aparece no app antes da compra" ao lado do preço e item P na lista.
- Ativação na WABA depende da permissão da Meta (DP-12) → item marcado na lista.
- View Transitions e `animation-timeline` sem suporte em algum navegador → efeitos
  opcionais; conteúdo igual.
- Demonstração animada pode distrair → pausa manual, pausa fora da tela, quadro estático
  com redução de movimento.

## Critérios de aceitação

- [x] (RF01) O HTML pré-renderizado de `/` DEVE ter as seções na ordem do RF01.
- [x] (RF02) O `<h1>` de `/` DEVE conter "código" e "só paga"; o hero DEVE ter "Criar
  conta" e o link para `/niveis`.
- [x] (RF03) Em teste com temporizadores falsos, a demonstração DEVE passar pelas cinco
  etapas em ordem e voltar à primeira.
- [x] (RF04) Em teste, o botão "Pausar demonstração" DEVE parar o avanço e virar
  "Retomar demonstração".
- [x] (RF05) Em teste com `prefers-reduced-motion: reduce`, a demonstração DEVE mostrar
  "Venda concluída" e não avançar.
- [x] (RF06, RF19) O teste de conteúdo DEVE barrar depoimento, estrelas, "clientes",
  fornecedor nomeado, vínculo oficial e aprovação garantida.
- [x] (RF09, RF15) `/` e `/niveis` DEVEM mostrar R$ 9,00, R$ 13,00 e R$ 19,00 e as
  tentativas; os valores DEVEM estar marcados.
- [x] (RF11) `/` DEVE mostrar R$ 15,00, R$ 20,00 e R$ 25,00 com 24, 48 e 72 horas e o aviso
  sobre a Meta.
- [x] (RF12) `/` DEVE conter "Código entregue é venda concluída" e "não é devolvido em
  dinheiro".
- [x] (RF13) Toda pergunta da Início DEVE existir na página Perguntas frequentes.
- [x] (RF16) `/termos` e `/privacidade` DEVEM manter o aviso de rascunho jurídico.
- [x] (RF17, RF18) O teste DEVE falhar se um `Pnn` existir só no código ou só na lista.
- [x] (RF20, RF23) Em teste, o revelar DEVE ocultar só blocos abaixo da dobra e não fazer
  nada com redução de movimento.
- [x] (RF22) A troca de página DEVE passar pelo `<ViewTransition>` do React no layout, com o
  cabeçalho fora da animação.
- [x] (RF24) Cada "Criar conta" DEVE registrar o evento com o seu local.
- [x] (RF25) O pós-build DEVE falhar se algum HTML tiver atributo `style`; `pnpm build`
  DEVE passar.
- [x] (RNF01) JavaScript inicial da Início ≤ 150 KB gzip e CSS ≤ 30 KB gzip, medidos no
  build. Medido em 03/12/2026: 148,3 KB de JavaScript (soma dos módulos pré-carregados no
  `index.html`) e 11,0 KB de CSS. Folga pequena: qualquer biblioteca nova pede ADR.
- [x] (RNF04) `pnpm check` verde com cobertura ≥ 80%.
- [x] (RNF05, RNF02) Prévia conferida no navegador em 1440 px e 375 px, rolando a página
  inteira, com animações e com a pausa da demonstração.

## Plano de implementação

1. Atualizar constituição e skill `conversao` com a regra de promessa marcada.
2. Conteúdo: `valores.ts`, `promessas.ts`, `inicio.ts`, `produto.ts`, `niveis.ts`,
   `como-funciona.ts`, `perguntas-frequentes.ts`, `global.ts`; `CONTEUDO-A-REVISAR.md`;
   teste de marcação.
3. Tokens do site e CSS de movimento (keyframes, utilitários, reduced motion, view
   transitions).
4. UI base: botões com microinteração, revelar ao rolar, moldura de janela, cabeçalho de
   página.
5. Seções da Início, demonstração do hero com testes.
6. Páginas Como funciona, Níveis e Perguntas frequentes; cabeçalho e rodapé.
7. Conferência do build sem atributo `style`; `pnpm check`, `pnpm build`.
8. Prévia em porta própria, revisão visual em desktop e mobile, correções.

## Skills relacionadas

- `.agents/skills/conversao/` — estrutura, CTA, promessas marcadas (atualizada).
- `.agents/skills/arquitetura/` — rota fina, seções, conteúdo tipado.
- `.agents/skills/tecnologias/tailwind/` — tokens, classes em mapa, sem biblioteca.
- `.agents/skills/seo/` — LCP de texto, CLS, JS mínimo.
- `.agents/skills/seguranca/` — CSP estrita.
- `.agents/skills/analytics-consentimento/` — evento de clique.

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
