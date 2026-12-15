# Conteúdo a revisar antes de publicar

> Lista única das promessas fortes do site comercial (spec 002, ADR-001). Cada linha tem o
> mesmo identificador `Pnn` do comentário `// REVISAR ANTES DE PUBLICAR: Pnn — <motivo>`
> nos arquivos de `app/conteudo/`. O teste `app/conteudo/conteudo.spec.ts` falha se um
> identificador existir só no código ou só aqui.
>
> **Antes de publicar:** Gabriel e Miguel confirmam, ajustam ou removem cada item. Ao remover
> uma promessa do código, remova a linha daqui (e vice-versa).
>
> Prova social inventada (depoimento, cliente, logo, avaliação, estatística de uso) não
> entra no site nem com marcação.

| ID | Texto publicado | Onde aparece | Arquivo | Motivo da revisão | Fonte |
|---|---|---|---|---|---|
| P01 | "Código na tela em segundos" | Definida, sem uso no hero desde 03/12 (texto C) | `app/conteudo/promessas.ts` | Tempo até o código não é medido nem garantido; depende do fornecedor e da Meta. | Pedido do Gabriel (03/12/2026) |
| P02 | "4 fornecedores" roteados | Definida, sem uso desde a revisão de copy de 03/12 (o roteamento não é diferencial de destaque no PRODUCT.md) | `app/conteudo/valores.ts` | O PRD lista quatro provedores, mas a OnlineSim depende de confirmação da política de reembolso (Riscos do PRD). | PRD, Escopo e Riscos |
| P03 | Bronze R$ 9,00, Silver R$ 13,00, Gold R$ 19,00 | Só nas ilustrações (demonstração do pedido, pedidos de exemplo e carteira de exemplo); a copy V2.1 não cita preço por nível | `app/conteudo/valores.ts` | Preços de exemplo do DP-01; o preço real é o do painel do Super Admin. | DP-01 |
| P04 | 1 tentativa (Bronze), até 2 (Silver), até 3 (Gold) | Níveis, tabela, perguntas, demonstração, faixa de fatos da Início ("até 3 tentativas no Gold") | `app/conteudo/valores.ts` | Valores provisórios e configuráveis do DP-02. | DP-02 |
| P05 | Janela de 20 minutos | Tabela de níveis, pergunta "E se o código não chegar?", contagem da demonstração | `app/conteudo/valores.ts` | Valor provisório e configurável do DP-02. | DP-02 |
| P06 | "Criar conta é grátis" | Definida, sem uso desde a revisão de copy de 03/12 | `app/conteudo/promessas.ts` | O PRD não diz que a conta é gratuita; só fala de carteira pré-paga. | Pedido do Gabriel |
| P07 | "Sem mensalidade" | Definida, sem uso desde a revisão de copy de 03/12 | `app/conteudo/promessas.ts` | O PRD não fala de mensalidade; confirmar que não haverá plano ou taxa fixa. | Pedido do Gabriel |
| P08 | "Só paga se chegar." / "Você só paga se ele chegar." / "Sem código, sem cobrança" | Subtítulo do hero, descrição de SEO e rodapé ("Você só é cobrado quando o código chega."); a frase `semCodigoSemCobranca` segue definida em `promessas.ts` | `app/conteudo/inicio.ts`, `app/conteudo/promessas.ts` | Slogan da regra do RF-PED-05 (reserva liberada sem código na janela); revisar a redação com o jurídico. | HU02, RF-PED-05 |
| P09 | "Código entregue ou reserva devolvida" | Definida em `promessas.ts`, sem uso na copy V2.1 (a regra aparece com outra redação, P15) | `app/conteudo/promessas.ts` | Garantia em forma de slogan (RF-PED-05 e RF-PED-07); revisar a redação com o jurídico. | Pedido do Gabriel |
| P12 | Demonstração e ilustrações: pedido #4821, horários 14:03:40 → 14:06:12, contagem da janela, número e código fictícios | Demonstração do hero, pedidos ilustrativos do bloco "Com o WabazSMS", trilha de auditoria ilustrativa, linha do tempo de Como funciona | `app/conteudo/inicio.ts`, `app/conteudo/produto.ts`, `app/conteudo/como-funciona.ts` | Horários ilustrativos; o tempo até o código não é medido. Número e código são fictícios e mascarados. | Ilustração |
| P13 | Exemplo `POST /v1/pedidos` com `{ "nivel": "gold" }` e webhook | Seção de API em Como funciona | `app/conteudo/como-funciona.ts` | A rota de pedidos ainda não existe na API; conferir nome da rota, campos e eventos quando a spec da API estiver pronta. | Contrato do briefing (`/v1`, camelCase, `Idempotency-Key`) |
| P15 | Janela de 20 min; sem código na janela a reserva volta inteira; "R$ 0" cobrado quando o código não chega | Garantias do hero ("Sem código em 20 min, a reserva volta"), faixa de regras, regras de cobrança, Como funciona, Níveis, perguntas | `app/conteudo/inicio.ts`, `produto.ts`, `niveis.ts`, `perguntas-frequentes.ts`, `como-funciona.ts` | Regra de produto (RF-PED-05); confirmar que vale para todos os níveis e fornecedores. | copy2.md, RF-PED-05 |
| P16 | O pedido escolhe entre os fornecedores o disponível e mais barato, pela regra do nível | Níveis, passo "Receba o número", SEO de Como funciona | `app/conteudo/produto.ts`, `niveis.ts`, `como-funciona.ts` | Roteamento pronto, pedidos ainda em rascunho. | copy2.md |
| P17 | Gold: "maior taxa de entrega medida" | Cartão Gold, tabela, perguntas | `app/conteudo/niveis.ts`, `perguntas-frequentes.ts` | **Precisa de prova**: exige medição publicável. Sem o dado, cortar a frase (recomendação do copy2.md). | copy2.md |
| P18 | Código na tela assim que chega | Passo "Veja o código" | `app/conteudo/produto.ts` | O tempo real depende do fornecedor; sem prazo na copy. | copy2.md |
| P19 | Carteira: Pix a partir de R$ 10,00, saldo sem validade, sem devolução em dinheiro, extrato dos pedidos em CSV | Passos, regras, carteira, perguntas | `app/conteudo/produto.ts`, `como-funciona.ts`, `perguntas-frequentes.ts` | Regra do produto, que consta nos Termos. O extrato é histórico de pedidos, sem foco em pessoa. | copy2.md |
| P20 | Acesso por perfis Admin, Operador e Financeiro e duas etapas | Carteira e acesso, equipe, perguntas | `app/conteudo/produto.ts`, `como-funciona.ts`, `perguntas-frequentes.ts` | Sem destaque e sem controle de gasto por pessoa (decisão do Miguel, 07/12/2026). | copy2.md |
| P21 | Ativação na WABA: o número entra na WABA e o código é confirmado sozinho | Hero e SEO da Início ("Compre o número e ative direto na sua WABA", sem "em breve", por decisão do time em 07/12/2026), ativação, passo opcional, tabela de níveis, perguntas | `app/conteudo/produto.ts`, `inicio.ts`, `niveis.ts`, `perguntas-frequentes.ts` | **Em rascunho; depende do App Review da Meta (`whatsapp_business_messaging`).** Versão (a) só no futuro, sem data. | copy2.md, DP-12 |
| P22 | Gestão de BMs/WABAs: status, qualidade e limite, sincronização a cada 6 h, alerta de reautorização | Seção de BMs, perguntas | `app/conteudo/produto.ts`, `perguntas-frequentes.ts` | **Em rascunho.** "Em breve" na versão (a). | copy2.md |
| P23 | Landing de verificação: prazos de 24/48/72 h, "apoia, não garante" | Seção da landing, perguntas | `app/conteudo/produto.ts`, `perguntas-frequentes.ts` | Em rascunho; sem preço na copy (valores vêm do painel). | copy2.md |
| P24 | API e webhooks assinados | Carteira e acesso, equipe, perguntas | `app/conteudo/produto.ts`, `como-funciona.ts`, `perguntas-frequentes.ts` | Em rascunho; ainda sem canal definido para avisar quando sair. | copy2.md |
| P25 | "Você paga também pela operação": justificativa de valor sem citar preço | Seção de valor, pergunta "Por que pagar mais" | `app/conteudo/inicio.ts`, `perguntas-frequentes.ts` | Hipótese de posicionamento. | copy2.md |
| P26 | Até 30 pedidos em andamento por organização | Como funciona, perguntas | `app/conteudo/como-funciona.ts`, `perguntas-frequentes.ts` | Limite do produto (RF-PED-10); pode mudar. | copy2.md |
| P27 | "Código entregue é venda concluída", mesmo que a Meta recuse o número depois | Regras de cobrança, perguntas | `app/conteudo/produto.ts`, `perguntas-frequentes.ts` | Regra de cobrança que consta nos Termos; revisar com o jurídico. | copy2.md |
| P28 | Operar a WABA de um cliente: "depende da regra da Meta", sem promessa | Ativação, perguntas | `app/conteudo/produto.ts`, `perguntas-frequentes.ts` | Regra da Meta sobre o número ser do titular da conta; revisar. | copy2.md |
| P29 | "Número virtual brasileiro, não é chip nem linha de celular"; pode falhar na verificação; "sem chip físico" | Subtítulo dos passos, ativação, níveis, perguntas | `app/conteudo/produto.ts`, `niveis.ts`, `perguntas-frequentes.ts` | A Meta lista VoIP como "not recommended" para código por SMS; trocar "sem chip físico" por "sem comprar chip" se o time preferir. | copy2.md |
| P30 | Pix pelo Mercado Pago; Embedded Signup oficial da Meta, "em breve" | Rodapé | `app/conteudo/global.ts` | Confirmar o meio de pagamento e o estado do Embedded Signup. | copy2.md |
| P31 | **Versão (b)** da ativação na WABA: "o número comprado entra cadastrado na sua BM", código confirmado sem copiar | Hero, SEO, faixa, ativação, passo opcional, chamada final, perguntas, quando `metaAprovada` for `true` | `app/conteudo/estado-meta.ts` e os arquivos de conteúdo | **Ligada por decisão do time em 07/12/2026 (`metaAprovada = true`), antes da aprovação da Meta: confirmar com o Gabriel e o jurídico antes de publicar.** Nunca prometer aceitação do número. | copy2.md |
| P32 | **Versão (b)** de BMs: status, qualidade e limite de cada BM e dos números no painel | SEO, seção de BMs, perguntas, quando `metaAprovada` for `true` | `app/conteudo/estado-meta.ts` e os arquivos de conteúdo | **Ligada por decisão do time em 07/12/2026 (`metaAprovada = true`), antes da aprovação da Meta: confirmar com o Gabriel e o jurídico antes de publicar.** Dados vêm da Meta; sem prometer tempo real. | copy2.md |
| P33 | **Versão (a)**: anunciar "em breve / quando a Meta aprovar" (hero, SEO, faixa, ativação, BMs, perguntas, passos) | Início, Como funciona, rodapé | `app/conteudo/inicio.ts`, `produto.ts`, `perguntas-frequentes.ts` | Só aparece se a chave `metaAprovada` voltar para `false`. Sem data, sem prazo. | copy2.md |

## Dados da empresa

Ficam em `app/conteudo/marca.ts` (`dadosEmpresa`); campo vazio não aparece no site.

| Dado | Valor | Onde aparece | Fonte |
|---|---|---|---|
| Razão social e CNPJ | Cronn Tecnologia Ltda, 67.080.512/0001-86 | Rodapé e chamada final | Cartão CNPJ (01/06/2026) |
| WhatsApp comercial | +55 31 99460-5740 | Rodapé ("Fale com a gente no WhatsApp") e chamada final | Gabriel (03/12/2026) |
