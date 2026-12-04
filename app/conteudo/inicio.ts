import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { marca } from './marca';
import type { SeoPagina } from './tipos';
import { janelaMinutos, precoNiveisCentavos, recargaPix, tentativasPorNivel } from './valores';

export const conteudoInicio = {
  seo: {
    titulo: 'Números virtuais de WhatsApp para verificação',
    descricao:
      'Número brasileiro para verificar o WhatsApp, com o código na tela. Sem código, a reserva volta para a carteira. Ativação direto na WABA.',
    caminho: '/',
  } satisfies SeoPagina,
  hero: {
    // A frase de marca aprovada em 03/12 fica impressa no cartão; o h1 diz o que se compra e a
    // regra de cobrança (spec 002, RF02).
    assinatura: 'NÚMEROS PARA QUEM OPERA WHATSAPP',
    titulo: 'Código na tela.',
    // REVISAR ANTES DE PUBLICAR: P08 — regra do RF-PED-05 em forma de slogan no h1; revisar a redação com o jurídico
    destaque: 'Só paga se chegar.',
    subtitulo:
      'Número brasileiro temporário, só para receber o código de verificação do WhatsApp. O valor fica reservado na carteira e só vira cobrança quando o SMS chega.',
    chamadaSecundaria: { rotulo: 'Comparar níveis', caminho: '/niveis' },
    garantias: [
      `Recarga por Pix a partir de ${formatarDinheiro(recargaPix.minimoCentavos)}`,
      // REVISAR ANTES DE PUBLICAR: P10 — ativação na WABA depende da permissão whatsapp_business_messaging no App Review da Meta (DP-12)
      'Ativação opcional na WABA',
      'Só WhatsApp, só números do Brasil',
    ],
  },
  // REVISAR ANTES DE PUBLICAR: P12 — demonstração ilustrativa: número e código fictícios, horários e contagem não medidos
  demo: {
    rotulo: `Demonstração animada de um pedido no ${marca.produto}: o nível Gold é escolhido, um número brasileiro aparece, o sistema aguarda o SMS dentro da janela, o código chega e a venda é concluída.`,
    legenda: 'Demonstração ilustrativa',
    endereco: 'app.sms.cronn.dev/pedidos/novo',
    titulo: 'Novo pedido',
    rotuloNivel: 'Nível',
    niveis: [
      { id: 'bronze', nome: 'Bronze', preco: formatarDinheiro(precoNiveisCentavos.bronze) },
      { id: 'silver', nome: 'Silver', preco: formatarDinheiro(precoNiveisCentavos.silver) },
      { id: 'gold', nome: 'Gold', preco: formatarDinheiro(precoNiveisCentavos.gold) },
    ],
    comprar: `Comprar número · ${formatarDinheiro(precoNiveisCentavos.gold)}`,
    roteando: 'Buscando o fornecedor de maior entrega',
    rotuloNumero: 'Seu número',
    numero: '+55 11 9●●●●-2048',
    copiar: 'Copiar',
    aguardando: 'Aguardando SMS',
    rotuloJanela: 'Janela',
    janelaSegundos: janelaMinutos * 60,
    tentativa: `Tentativa 1 de ${String(tentativasPorNivel.gold)}`,
    reservado: `${formatarDinheiro(precoNiveisCentavos.gold)} reservado`,
    rotuloCodigo: 'Código de verificação',
    codigo: ['3', '1', '8', '4', '6', '2'],
    recebidoEm: 'Código recebido na janela',
    concluido: 'Venda concluída',
    cobrado: `${formatarDinheiro(precoNiveisCentavos.gold)} cobrado da reserva`,
    etapas: ['Nível', 'Número', 'SMS', 'Código', 'Concluído'],
    notificacao: { titulo: 'Código recebido', texto: 'Pedido Gold · 318 462' },
    pausar: 'Pausar demonstração',
    retomar: 'Retomar demonstração',
  },
  fatos: {
    titulo: `O ${marca.produto} em quatro regras`,
    itens: [
      { valor: 'R$ 0', rotulo: 'cobrado quando o código não chega' },
      { valor: `${String(janelaMinutos)} min`, rotulo: 'de janela para o SMS chegar' },
      { valor: '3', rotulo: 'níveis de roteamento, escolhidos pedido a pedido' },
      {
        valor: formatarDinheiro(recargaPix.minimoCentavos).replace(',00', ''),
        rotulo: 'recarga mínima por Pix, saldo sem validade',
      },
    ],
  },
  jeitoAntigo: {
    sobretitulo: 'O jeito antigo',
    titulo: 'Cinco abas, cinco saldos e nenhum código.',
    subtitulo:
      'Quem opera WhatsApp conhece a rotina: um site por fornecedor, saldo preso em cada painel, número que nunca recebe o SMS e código copiado à mão para a Meta.',
    antes: {
      titulo: 'Antes',
      abas: [
        { nome: 'Fornecedor A', alerta: 'Saldo: US$ 3,17' },
        { nome: 'Fornecedor B', alerta: 'Sem número disponível' },
        { nome: 'Fornecedor C', alerta: 'SMS não chegou' },
        { nome: 'Fornecedor D', alerta: 'Sessão expirada' },
      ],
      itens: [
        'Um login e um saldo em cada site',
        'Número que não recebe o SMS, e o dinheiro fica lá',
        'Código copiado do painel e colado na Meta, um por um',
        'Ninguém sabe quem comprou o quê nem quanto foi gasto',
      ],
    },
    depois: {
      titulo: `Com o ${marca.produto}`,
      resumo: '1 pedido · 1 carteira',
      // REVISAR ANTES DE PUBLICAR: P12 — pedidos, números e código ilustrativos
      pedidos: [
        { nivel: 'Gold', numero: '9●●●●-2048', estado: 'Código 318 462', tom: 'entregue' },
        { nivel: 'Silver', numero: '9●●●●-7731', estado: 'Aguardando SMS', tom: 'aguardando' },
        { nivel: 'Bronze', numero: '9●●●●-0954', estado: 'Reserva devolvida', tom: 'devolvido' },
      ],
      itens: [
        'Um login, uma carteira e o número escolhido entre vários fornecedores',
        'Sem código na janela, a reserva volta inteira',
        'Com a BM conectada, o código é confirmado na WABA sozinho',
        'Equipe com perfis, trilha de auditoria e extrato em CSV',
      ],
    },
  },
  perguntas: {
    sobretitulo: 'Antes de criar a conta',
    titulo: 'As perguntas que todo operador faz.',
    verTodas: 'Ver todas as perguntas',
  },
} as const;
