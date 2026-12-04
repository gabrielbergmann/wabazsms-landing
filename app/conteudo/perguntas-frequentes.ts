import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { conteudoGlobal } from './global';
import { marca } from './marca';
import type { GrupoPerguntas, Pergunta, SeoPagina } from './tipos';
import { promessas } from './promessas';
import {
  janelaMinutos,
  pedidosSimultaneos,
  planosLanding,
  precoNiveisCentavos,
  recargaPix,
  tentativasPorNivel,
} from './valores';

const precosLanding = planosLanding
  .map((plano) => `${String(plano.horas)} horas por ${formatarDinheiro(plano.precoCentavos)}`)
  .join(', ');

// Respostas com fatos do PRD; números e promessas vêm de valores.ts e promessas.ts, já marcados.
export const gruposPerguntas: readonly GrupoPerguntas[] = [
  {
    titulo: 'Sobre o serviço',
    perguntas: [
      {
        id: 'o-que-e',
        pergunta: `O que é o ${marca.produto}?`,
        resposta: `Números virtuais de WhatsApp do Brasil para receber o código de verificação. Você escolhe o nível, recebe o número e vê o código na tela, ao vivo. Se o código não chegar, a reserva volta. É um produto da ${marca.empresa}.`,
      },
      {
        id: 'para-quem',
        pergunta: 'Para quem é o serviço?',
        resposta:
          'Para empresas, agências e pessoas físicas que operam WhatsApp e precisam de números para receber o código de verificação.',
      },
      {
        id: 'outros-servicos',
        pergunta: 'O número serve para outros aplicativos ou outros países?',
        resposta:
          'Não. Os números são só do Brasil e só para o WhatsApp. Telegram, bancos, gov.br e outros serviços não são atendidos.',
      },
      {
        id: 'numero-permanente',
        pergunta: 'O número fica comigo depois da verificação?',
        resposta:
          'Não. O número existe para receber o código de verificação, não é aluguel de longo prazo. Se a Meta pedir uma nova verificação mais tarde, o número pode não estar mais disponível. Para proteger a conta, ative a verificação em duas etapas no WhatsApp (na ativação pela WABA, o PIN já é registrado).',
      },
    ],
  },
  {
    titulo: 'Pedidos e cobrança',
    perguntas: [
      {
        id: 'diferenca-niveis',
        pergunta: 'Qual a diferença entre Bronze, Silver e Gold?',
        resposta: `Bronze usa o fornecedor disponível mais barato, com ${String(tentativasPorNivel.bronze)} tentativa. Silver também usa o mais barato e, se falhar, troca de fornecedor sozinho (até ${String(tentativasPorNivel.silver)} tentativas). Gold vai para o fornecedor com a maior taxa de entrega medida, usa a opção premium quando houver e tenta até ${String(tentativasPorNivel.gold)} vezes.`,
      },
      {
        id: 'preco',
        pergunta: 'Quanto custa um número?',
        resposta: `Bronze ${formatarDinheiro(precoNiveisCentavos.bronze)}, Silver ${formatarDinheiro(precoNiveisCentavos.silver)} e Gold ${formatarDinheiro(precoNiveisCentavos.gold)} por número, nos preços de lançamento. ${conteudoGlobal.avisoPreco} O valor fica reservado no pedido e só vira cobrança quando o código chega.`,
      },
      {
        id: 'codigo-nao-chegou',
        pergunta: 'E se o código não chegar?',
        resposta: `A reserva volta inteira para a carteira. Se o código não chegar dentro da janela de ${String(janelaMinutos)} minutos, o pedido é cancelado no fornecedor e você não paga nada. ${promessas.semCodigoSemCobranca}.`,
      },
      {
        id: 'meta-recusou',
        pergunta: 'E se a Meta recusar ou banir o número depois que o código chegou?',
        resposta:
          'Código entregue é venda concluída. Depois que o código chega, o fornecedor já cobrou o SMS e não há estorno, mesmo que a Meta recuse ou bana o número depois. A regra aparece antes de você confirmar cada compra.',
      },
      {
        id: 'novo-sms',
        pergunta: 'Posso pedir um novo SMS?',
        // REVISAR ANTES DE PUBLICAR: P14 — novo SMS gratuito é decisão provisória do DP-03
        resposta:
          'Sim. Enquanto a janela do pedido estiver aberta e o fornecedor permitir, você pede um novo SMS no mesmo número, sem custo extra.',
      },
      {
        id: 'cancelar',
        pergunta: 'Posso cancelar um pedido?',
        resposta:
          'Sim. Um pedido sem código pode ser cancelado depois do tempo mínimo exigido pelo fornecedor, com a reserva de volta inteira na carteira.',
      },
      {
        id: 'pedidos-simultaneos',
        pergunta: 'Quantos pedidos posso ter ao mesmo tempo?',
        resposta: `Cada organização pode ter até ${String(pedidosSimultaneos)} pedidos em andamento ao mesmo tempo.`,
      },
    ],
  },
  {
    titulo: 'Carteira e pagamento',
    perguntas: [
      {
        id: 'recarga',
        pergunta: 'Como recarrego a carteira?',
        resposta: `Por Pix, de ${formatarDinheiro(recargaPix.minimoCentavos)} a ${formatarDinheiro(recargaPix.maximoCentavos)} por recarga. O app mostra o QR Code e o Pix Copia e Cola, e o saldo é creditado depois que o pagamento é confirmado.`,
      },
      {
        id: 'saldo-expira',
        pergunta: 'O saldo expira? Posso pedir o dinheiro de volta?',
        resposta:
          'O saldo não expira e não é devolvido em dinheiro. Ele fica na carteira para pedidos de número e landings, então recarregue o que pretende gastar.',
      },
      {
        id: 'cartao-boleto',
        pergunta: 'Aceitam cartão ou boleto? Emitem nota fiscal?',
        resposta: 'Nesta fase a recarga é só por Pix, e o serviço não emite nota fiscal.',
      },
      {
        id: 'extrato',
        pergunta: 'Consigo acompanhar os gastos?',
        resposta:
          'Sim. O app mostra o saldo disponível, o saldo reservado e o extrato com filtros e exportação em CSV.',
      },
    ],
  },
  {
    titulo: 'WABA e landing de verificação',
    perguntas: [
      {
        id: 'precisa-bm',
        pergunta: 'Preciso conectar a minha BM para comprar um número?',
        resposta:
          'Não. A compra funciona sem BM: o código aparece na tela e você usa onde quiser. Conectar a BM é opcional e só serve para ativar o número direto na WABA.',
      },
      {
        id: 'ativacao-waba',
        pergunta: 'O que é a ativação na WABA?',
        resposta:
          'Para quem conecta a BM, é a opção de ativar o número comprado numa WABA. Você informa o nome de exibição e o sistema adiciona o número, pede o SMS à Meta, captura o código e confirma, sem copiar e colar.',
      },
      {
        id: 'landing',
        pergunta: 'O que é a landing de verificação e quanto custa?',
        resposta: `É uma página institucional temporária da sua empresa, criada por um formulário guiado, para apoiar a verificação da empresa na Meta. A publicação custa ${precosLanding}, cobrados da carteira no ato da publicação.`,
      },
      {
        id: 'landing-garante',
        pergunta: 'A landing garante a aprovação da Meta?',
        resposta:
          'Não. A landing apoia a verificação, mas a aprovação é decisão da Meta e não é garantida. No fim do prazo ela sai do ar sozinha, e você pode renovar somando um novo prazo ao vencimento.',
      },
    ],
  },
  {
    titulo: 'Conta, equipe e segurança',
    perguntas: [
      {
        id: 'cadastro',
        pergunta: 'Como crio a conta?',
        resposta:
          'Com e-mail e senha ou com Google. O cadastro pede nome, e-mail e CPF ou CNPJ, e o e-mail precisa ser confirmado antes da primeira compra.',
      },
      {
        id: 'equipe',
        pergunta: 'Posso trabalhar em equipe?',
        resposta:
          'Sim. Cada organização convida pessoas com os perfis Admin, Operador ou Financeiro, e uma pessoa pode participar de mais de uma organização.',
      },
      {
        id: 'seguranca-conta',
        pergunta: 'Como a minha conta é protegida?',
        resposta:
          'Com verificação em duas etapas por aplicativo autenticador, com códigos de recuperação. Ações de dinheiro, permissões e chaves de API ficam registradas em trilha de auditoria.',
      },
      {
        id: 'api',
        pergunta: 'Existe API para integrar com o meu sistema?',
        resposta:
          'Sim. A API pública é versionada e documentada, usa chaves de API com escopos e envia eventos de pedido e de carteira por webhooks assinados.',
      },
      {
        id: 'codigo-guardado',
        pergunta: 'Por quanto tempo o texto do SMS e o código ficam guardados?',
        resposta:
          'Por 30 dias depois do recebimento. Depois disso, o texto do SMS e o código são apagados, e os demais dados do pedido continuam no histórico.',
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

/** Seleção exibida na página inicial. */
export const perguntasResumo: readonly Pergunta[] = [
  'codigo-nao-chegou',
  'meta-recusou',
  'precisa-bm',
  'preco',
  'numero-permanente',
  'saldo-expira',
].map(buscarPergunta);

/** Seleção exibida na página Níveis. */
export const perguntasNiveis: readonly Pergunta[] = [
  'diferenca-niveis',
  'preco',
  'codigo-nao-chegou',
  'novo-sms',
].map(buscarPergunta);

export const conteudoPerguntasFrequentes = {
  seo: {
    titulo: 'Perguntas frequentes',
    descricao:
      'Dúvidas sobre o WabazSMS: níveis, preço, código que não chega, carteira por Pix, ativação na WABA, landing de verificação, equipe e segurança.',
    caminho: '/perguntas-frequentes',
  } satisfies SeoPagina,
  cabecalho: {
    sobretitulo: 'Perguntas frequentes',
    titulo: 'Respostas diretas.',
    destaque: 'Sem letra miúda.',
    introducao: `Como o ${marca.produto} funciona, quanto custa, o que acontece quando o código não chega e como a sua conta é protegida.`,
  },
  rotuloIndice: 'Assuntos',
} as const;
