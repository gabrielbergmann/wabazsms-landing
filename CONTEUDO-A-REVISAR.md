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
| P03 | Bronze R$ 9,00, Silver R$ 13,00, Gold R$ 19,00 | Níveis (Início e página), demonstração, perguntas, auditoria ilustrativa, carteira ilustrativa | `app/conteudo/valores.ts` | Preços de exemplo do DP-01; o preço real é o do painel do Super Admin. | DP-01 |
| P04 | 1 tentativa (Bronze), até 2 (Silver), até 3 (Gold) | Níveis, tabela, perguntas, demonstração | `app/conteudo/valores.ts` | Valores provisórios e configuráveis do DP-02. | DP-02 |
| P05 | Janela de 20 minutos | Tabela de níveis, pergunta "E se o código não chegar?", contagem da demonstração | `app/conteudo/valores.ts` | Valor provisório e configurável do DP-02. | DP-02 |
| P06 | "Criar conta é grátis" | Definida, sem uso desde a revisão de copy de 03/12 | `app/conteudo/promessas.ts` | O PRD não diz que a conta é gratuita; só fala de carteira pré-paga. | Pedido do Gabriel |
| P07 | "Sem mensalidade" | Definida, sem uso desde a revisão de copy de 03/12 | `app/conteudo/promessas.ts` | O PRD não fala de mensalidade; confirmar que não haverá plano ou taxa fixa. | Pedido do Gabriel |
| P08 | "Só paga se chegar." / "Você só paga se ele chegar." / "Sem código, sem cobrança" | h1 da Início, regras, níveis, perguntas | `app/conteudo/promessas.ts`, `app/conteudo/inicio.ts` | Slogan da regra do RF-PED-05 (reserva liberada sem código na janela); revisar a redação com o jurídico. | HU02, RF-PED-05 |
| P09 | "Código entregue ou reserva devolvida" | Sobretítulo da chamada final | `app/conteudo/promessas.ts` | Garantia em forma de slogan (RF-PED-05 e RF-PED-07); revisar a redação com o jurídico. | Pedido do Gabriel |
| P10 | "O número entra na WABA já verificado." / "Ativação opcional na WABA" / "BM conectada pelo cadastro oficial da Meta" | Seções BMs conectadas e ativação na WABA, itens do hero e da chamada final, rodapé | `app/conteudo/produto.ts`, `app/conteudo/inicio.ts`, `app/conteudo/global.ts` | A ativação depende da permissão `whatsapp_business_messaging` no App Review da Meta. | DP-12 |
| P11 | "Publique um em minutos." | Seção da landing de verificação (Início e Como funciona) | `app/conteudo/produto.ts` | Tempo não medido; depende de o cliente preencher o formulário. | Pedido do Gabriel |
| P12 | Demonstração e ilustrações: pedido #4821, horários 14:03:40 → 14:06:12, contagem da janela, número e código fictícios | Demonstração do hero, pedidos ilustrativos do bloco "Com o WabazSMS", trilha de auditoria ilustrativa, linha do tempo de Como funciona | `app/conteudo/inicio.ts`, `app/conteudo/produto.ts`, `app/conteudo/como-funciona.ts` | Horários ilustrativos; o tempo até o código não é medido. Número e código são fictícios e mascarados. | Ilustração |
| P13 | Exemplo `POST /v1/pedidos` com `{ "nivel": "gold" }` e webhook | Seção de API em Como funciona | `app/conteudo/como-funciona.ts` | A rota de pedidos ainda não existe na API; conferir nome da rota, campos e eventos quando a spec da API estiver pronta. | Contrato do briefing (`/v1`, camelCase, `Idempotency-Key`) |
| P14 | Novo SMS "sem custo extra" | Pergunta "Posso pedir um novo SMS?" | `app/conteudo/perguntas-frequentes.ts` | Decisão provisória do DP-03. | DP-03 |

## Dados da empresa

Ficam em `app/conteudo/marca.ts` (`dadosEmpresa`); campo vazio não aparece no site.

| Dado | Valor | Onde aparece | Fonte |
|---|---|---|---|
| Razão social e CNPJ | Cronn Tecnologia Ltda, 67.080.512/0001-86 | Rodapé e chamada final | Cartão CNPJ (01/06/2026) |
| WhatsApp comercial | +55 31 99460-5740 | Rodapé ("Fale com a gente no WhatsApp") e chamada final | Gabriel (03/12/2026) |
