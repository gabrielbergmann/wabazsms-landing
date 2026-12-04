---
version: 1
slug: "app-routes-inicio-tsx"
primary_target: "app/routes/inicio.tsx"
related_targets: ["app/routes/niveis.tsx","app/routes/como-funciona.tsx","app/routes/perguntas-frequentes.tsx"]
---

# Site comercial — Início (e páginas irmãs)

Modo: Persuade. Público: agências e gestores de BM, depois empresas, depois pessoa física.
Ação: criar conta no app. Prova: o mecanismo demonstrado (reserva, código, cobrança só se chegar);
nenhuma prova social. Restrições: CSP sem style inline, JS inicial da Início até 150 KB gzip,
promessas marcadas em CONTEUDO-A-REVISAR.md.

## Direction contract

THESIS: O site é o cartão do chip. O número se destaca do plástico e o código aparece na
raspadinha. Recusa o hero dividido com celular mockup e a fileira de cartões iguais.

OWN-WORLD (revisto em 03/12/2026 para combinar com o app): blocos de tinta escura (#131311) com
o recorte do chip cobrem regiões inteiras (hero, Gold, regras, chamada final), com texto branco;
impressão branca fria (#F3F4F1) é o chão; o verde do app (#0F7A52) só como destaque (botões,
marcadores, Gold), e #3ECF8E para verde sobre a tinta. No hero, a tela de pedido do app em janela
clara, no lugar de ilustração. Contatos de chip em ouro, prata e bronze marcam Gold, Silver e
Bronze. Display em grotesca expandida pesada (Archivo largo), corpo em Archivo normal. Sem
laranja, sem degradê, sem brilho, sem grade, sem sobretítulo.

STORY: O visitante entende em uma tela que compra um número, vê o código aparecer na raspadinha e
só paga se ele chegar; confia porque a reserva, a cobrança e a devolução estão à mostra; clica em
Criar conta.

FIRST VIEWPORT: Um cartão de chip laranja ocupa a largura do conteúdo, cantos de cartão. À
esquerda, o h1 "Código na tela. Só paga se chegar." em grotesca larga preta (a frase de marca
"Números para quem opera WhatsApp" fica no microtexto do cartão), subtítulo e o botão
preto Criar conta impressos no plástico. À direita, o chip destacável com o número e, abaixo, a
raspadinha onde o código se revela; trilha reserva → código → cobrado. Garantias em linha sob o
botão.

FORM: Cartão do chip, candidato 3 da minha lista ordenada (sorteado). seed:58489fb0682983e3

Assinatura: a raspadinha prateada se limpa e revela o código (ciclo do demo, pausável, quadro
final com redução de movimento). Movimento: o chip "estala" ao se destacar; o resto é quieto.

Raises: uma cor de plástico mais o preto, sem cinza decorativo (ikeda-datamatics); a estrutura do
dinheiro à mostra como único ornamento (craft-making-coptic-exposed-binding); todo estado mostra o
caminho, não só o selo (signals-instruments-night-flight-six-pack).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
