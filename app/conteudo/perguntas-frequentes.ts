import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { metaAprovada } from './estado-meta';
import { marca } from './marca';
import type { GrupoPerguntas, Pergunta, SeoPagina } from './tipos';
import { janelaMinutos, pedidosSimultaneos, recargaPix } from './valores';

// Copy V2.1 (copy2.md). A ordem dos grupos segue o foco do hero: WABA e BM primeiro. Onde há duas
// versões, `metaAprovada` escolhe: false = (a) "em breve", true = (b) direta.
export const gruposPerguntas: readonly GrupoPerguntas[] = [
  {
    titulo: 'WABA e BM',
    perguntas: [
      {
        id: 'numero-na-bm',
        pergunta: 'O número que eu compro já entra cadastrado na minha BM?',
        // REVISAR ANTES DE PUBLICAR: P21 — ativação na WABA; em rascunho e dependente do App Review da Meta (DP-12)
        // REVISAR ANTES DE PUBLICAR: P33 — versão (a) anuncia "em breve" um recurso em rascunho, sem data nem prazo
        // REVISAR ANTES DE PUBLICAR: P31 — versão (b): só depois do App Review da Meta e do ok do Gabriel; nunca prometer aceitação do número
        resposta: metaAprovada
          ? 'Sim, se você conectar a BM e marcar “ativar na WABA” na compra. A Meta decide se aceita o número; o WabazSMS não garante a aprovação.'
          : 'Ainda não. É o recurso que estamos construindo: com a BM conectada, o número comprado será cadastrado na WABA e o código confirmado sem copiar e colar. Depende da aprovação da Meta e não tem data. Hoje você compra o número e vê o código na tela.',
      },
      {
        id: 'status-bms',
        pergunta: 'Vejo o status de cada BM e dos números no painel?',
        // REVISAR ANTES DE PUBLICAR: P22 — gestão de BMs, status, qualidade e limite; em rascunho
        // REVISAR ANTES DE PUBLICAR: P32 — versão (b): dados vêm da Meta e podem mudar; sem prometer atualização em tempo real; só depois do App Review
        resposta: metaAprovada
          ? 'Sim. O painel mostra as WABAs, os números, a qualidade e o limite de mensagens de cada BM conectada. Os dados vêm da Meta e podem mudar.'
          : 'Em breve. Quando a Meta aprovar, o painel vai mostrar as WABAs, os números, a qualidade e o limite de mensagens de cada BM, e avisar quando uma pedir reautorização. Hoje essa visão não está disponível.',
      },
      {
        id: 'precisa-bm',
        pergunta: 'Preciso conectar a BM para comprar um número?',
        resposta:
          'Não. A compra funciona sem BM e o código aparece na tela. Conectar a BM é opcional e só serve para ativar o número na WABA.',
      },
      {
        id: 'ativacao-waba',
        pergunta: 'O que é a ativação na WABA?',
        resposta: metaAprovada
          ? 'Para quem conecta a BM, é a opção de ativar o número comprado numa WABA: o sistema adiciona o número, pede o SMS à Meta, captura o código e confirma.'
          : 'Para quem conecta a BM, é a opção de ativar o número comprado numa WABA: o sistema adiciona o número, pede o SMS à Meta, captura o código e confirma. Está em breve e sujeita à aprovação da Meta.',
      },
      {
        id: 'landing-verificacao',
        pergunta: 'O que é a landing de verificação? Garante a aprovação?',
        // REVISAR ANTES DE PUBLICAR: P23 — landing de verificação; em rascunho; "apoia, não garante"
        resposta:
          'É uma página institucional temporária para apoiar a verificação da empresa na Meta. Não garante a aprovação, que é decisão da Meta. Em breve.',
      },
    ],
  },
  {
    titulo: 'Dúvidas de quem opera',
    perguntas: [
      {
        id: 'banimento',
        pergunta: 'Funciona no WhatsApp e na WABA? Vou ser banido?',
        // REVISAR ANTES DE PUBLICAR: P29 — número virtual pode falhar na verificação; a Meta lista VoIP como "not recommended" para código por SMS; revisar com o jurídico
        // REVISAR ANTES DE PUBLICAR: P27 — código entregue é venda concluída, mesmo que a Meta recuse o número depois
        resposta:
          'Não prometemos isso. Número virtual pode falhar na verificação, e a decisão de aceitar ou recusar o número é da Meta. Também não garantimos que a conta fique aprovada depois. O que o WabazSMS controla é a regra de cobrança: sem código na janela, a reserva volta; código entregue é venda concluída, mesmo que a Meta recuse o número depois.',
      },
      {
        id: 'waba-de-cliente',
        pergunta: 'Posso operar a WABA de um cliente com esse número?',
        // REVISAR ANTES DE PUBLICAR: P28 — depende da regra da Meta (número do titular da conta); a copy descreve sem citar o texto da regra; revisar
        resposta:
          'Depende da regra da Meta e da aprovação do aplicativo. A Meta exige que o número usado na plataforma seja do titular da conta e decide caso a caso. A ativação direta na WABA não garante aceitação. Leia as regras da Meta antes de usar o número para um cliente.',
      },
      {
        id: 'numero-real',
        pergunta: 'É número real? Posso usar como chip?',
        resposta:
          'Não. São números virtuais brasileiros, só para receber o código de verificação do WhatsApp. Não são chips físicos nem linhas de celular.',
      },
      {
        id: 'por-que-pagar',
        pergunta: 'Por que pagar mais que um número avulso?',
        // REVISAR ANTES DE PUBLICAR: P25 — justificativa de valor sem citar preço nem comparar com terceiros; hipótese de posicionamento
        resposta:
          'Um número avulso entrega um código. No WabazSMS você paga também pela escolha entre fornecedores, pela carteira com extrato dos pedidos e pela reserva devolvida; o cadastro na WABA e o status das BMs também entram no preço. Se você só precisa de um código de vez em quando, um site avulso pode servir.',
      },
      {
        id: 'codigo-nao-chegou',
        pergunta: 'E se o código não chegar?',
        // REVISAR ANTES DE PUBLICAR: P15 — janela de 20 minutos e reserva devolvida; novo SMS depende do fornecedor
        resposta: `A reserva volta inteira para a carteira. Se o código não chegar em ${String(janelaMinutos)} minutos, o pedido é cancelado no fornecedor e você não paga. Enquanto a janela estiver aberta e o fornecedor permitir, você pede um novo SMS no mesmo número. Dá também para cancelar depois do tempo mínimo do fornecedor.`,
      },
      {
        id: 'dinheiro-preso',
        pergunta: 'Meu dinheiro fica preso?',
        // REVISAR ANTES DE PUBLICAR: P19 — saldo sem validade, sem devolução em dinheiro; extrato dos pedidos exportável em CSV
        resposta:
          'O saldo não expira e não é devolvido em dinheiro. A parte reservada volta para a carteira quando o código não chega. O extrato mostra cada reserva, cobrança e devolução dos pedidos e pode ser exportado em CSV. Recarregue o que pretende gastar.',
      },
      {
        id: 'e-da-meta',
        pergunta: 'O WabazSMS é da Meta ou do WhatsApp?',
        resposta: `Não. É um produto da ${marca.empresa}. O ${marca.produto} não é da Meta nem do WhatsApp.`,
      },
    ],
  },
  {
    titulo: 'O produto',
    perguntas: [
      {
        id: 'o-que-e',
        pergunta: `O que é o ${marca.produto}?`,
        resposta: `Uma plataforma para operar WhatsApp: número virtual brasileiro para receber o código, carteira em reais, cadastro do número na WABA, status das BMs e, em breve, API. É um produto da ${marca.empresa}.`,
      },
      {
        id: 'para-quem',
        pergunta: 'Para quem é?',
        resposta:
          'Para operadores e agências que compram número e lidam com mais de uma BM. Pessoa física também pode usar. Quem só precisa de um código ocasional talvez não precise de uma plataforma.',
      },
      {
        id: 'numero-permanente',
        pergunta: 'O número fica comigo depois da verificação?',
        resposta:
          'Não. O número existe para receber o código de verificação; não é aluguel de longo prazo. Se a Meta pedir nova verificação mais tarde, o número pode não estar mais disponível. Ative a verificação em duas etapas no WhatsApp.',
      },
      {
        id: 'outros-servicos',
        pergunta: 'O número serve para outros aplicativos ou países?',
        resposta:
          'Não. Só WhatsApp e só números do Brasil. Telegram, bancos e gov.br não são atendidos.',
      },
      {
        id: 'diferenca-niveis',
        pergunta: 'Qual a diferença entre Bronze, Silver e Gold?',
        // REVISAR ANTES DE PUBLICAR: P17 — "maior taxa de entrega medida" exige medição publicável; sem o dado, cortar a frase
        resposta:
          'Bronze usa o fornecedor mais barato, uma tentativa. Silver troca de fornecedor se o primeiro falhar, até 2 tentativas. Gold vai ao fornecedor com a maior taxa de entrega medida e tenta até 3 vezes.',
      },
    ],
  },
  {
    titulo: 'Carteira e conta',
    perguntas: [
      {
        id: 'recarga',
        pergunta: 'Como recarrego?',
        resposta: `Por Pix pelo Mercado Pago, a partir de ${formatarDinheiro(recargaPix.minimoCentavos)}. O app mostra o QR Code e o Pix Copia e Cola, e o saldo entra depois da confirmação.`,
      },
      {
        id: 'cartao-boleto',
        pergunta: 'Aceitam cartão ou boleto? Emitem nota fiscal?',
        resposta: 'Nesta fase a recarga é só por Pix e o serviço não emite nota fiscal.',
      },
      {
        id: 'pedidos-simultaneos',
        pergunta: 'Quantos pedidos ao mesmo tempo?',
        // REVISAR ANTES DE PUBLICAR: P26 — limite de pedidos simultâneos por organização (RF-PED-10); pode mudar
        resposta: `Até ${String(pedidosSimultaneos)} por organização.`,
      },
      {
        id: 'cadastro',
        pergunta: 'Como crio a conta?',
        resposta:
          'Com e-mail e senha ou com Google. Pede nome, e-mail e CPF ou CNPJ; o e-mail precisa ser confirmado antes da primeira compra.',
      },
      {
        id: 'seguranca-conta',
        pergunta: 'Como a conta é protegida? Posso dar acesso a outras pessoas?',
        // REVISAR ANTES DE PUBLICAR: P20 — duas etapas e perfis de acesso (estado "pronta"); sem destaque e sem controle de gasto por pessoa
        resposta:
          'Verificação em duas etapas por aplicativo autenticador, com códigos de recuperação. Cada organização convida pessoas com os perfis Admin, Operador ou Financeiro.',
      },
      {
        id: 'api',
        pergunta: 'Existe API?',
        // REVISAR ANTES DE PUBLICAR: P24 — API pública e webhooks assinados; em rascunho; sem canal definido para avisar quando sair
        resposta:
          'Está em desenvolvimento: API versionada, chaves por escopo e webhooks assinados.',
      },
    ],
  },
];

export const todasPerguntas: readonly Pergunta[] = gruposPerguntas.flatMap(
  (grupo) => grupo.perguntas,
);

function buscarPergunta(id: string): Pergunta {
  const pergunta = todasPerguntas.find((item) => item.id === id);
  if (pergunta === undefined) {
    throw new Error(`Pergunta frequente inexistente: ${id}`);
  }
  return pergunta;
}

/** Seleção exibida na página inicial (perguntas 1, 2, 3 e 6 da V2.1). */
export const perguntasResumo: readonly Pergunta[] = [
  'numero-na-bm',
  'status-bms',
  'precisa-bm',
  'banimento',
].map(buscarPergunta);

/** Seleção exibida na página Níveis (perguntas 1, 5 e a diferença entre os níveis, como no copy2.md). */
export const perguntasNiveis: readonly Pergunta[] = [
  'numero-na-bm',
  'landing-verificacao',
  'diferenca-niveis',
].map(buscarPergunta);

export const conteudoPerguntasFrequentes = {
  seo: {
    titulo: 'Perguntas frequentes sobre o WabazSMS',
    descricao:
      'Número já na BM, WABA, status das BMs, código que não chega, número virtual, regras da Meta, carteira por Pix e API. Respostas com os limites.',
    caminho: '/perguntas-frequentes',
  } satisfies SeoPagina,
  cabecalho: {
    sobretitulo: 'Perguntas frequentes',
    titulo: 'Respostas diretas.',
    destaque: 'Inclusive sobre o que não prometemos.',
    introducao: 'O que o WabazSMS faz, o que ele não promete e o que a decisão da Meta muda.',
  },
  rotuloIndice: 'Assuntos',
} as const;
