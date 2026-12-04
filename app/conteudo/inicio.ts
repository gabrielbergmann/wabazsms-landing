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
      `Pix pelo Mercado Pago, a partir de ${formatarDinheiro(recargaPix.minimoCentavos)}`,
      // REVISAR ANTES DE PUBLICAR: P10 — ativação na WABA depende da permissão whatsapp_business_messaging no App Review da Meta (DP-12)
      'Ativação opcional na WABA',
      'Só WhatsApp, só números do Brasil',
    ],
  },
  // REVISAR ANTES DE PUBLICAR: P12 — demonstração ilustrativa: número, código, identificador e horários fictícios; contagem não medida
  demo: {
    rotulo: `Demonstração animada de um pedido no app do ${marca.produto}: o pedido Gold é criado, o número brasileiro aparece, a janela corre enquanto o sistema aguarda o SMS, o código chega e o valor reservado é cobrado.`,
    legenda: 'Como um pedido aparece no app',
    endereco: 'app.sms.cronn.dev/pedidos/4821',
    rotuloPedido: 'Pedido #4821',
    nivel: 'Gold',
    valor: formatarDinheiro(precoNiveisCentavos.gold),
    etapas: ['Criado', 'Número obtido', 'Aguardando código', 'Código recebido', 'Concluído'],
    concluido: 'Concluído',
    rotuloNumero: 'Número',
    numero: '+55 11 9●●●●-2048',
    buscandoNumero: 'Buscando número…',
    copiar: 'Copiar',
    rotuloCodigo: 'Código de verificação',
    aguardandoCodigo: 'Aguardando o código…',
    codigo: ['3', '1', '8', '4', '6', '2'],
    rotuloJanela: 'Janela',
    janelaSegundos: janelaMinutos * 60,
    // A espera pelo SMS anda 37,5 vezes mais rápido: 4 s de demo = 2 min 30 s de janela, como na linha do tempo.
    escalaAguardando: 37.5,
    tentativa: `Tentativa 1 de ${String(tentativasPorNivel.gold)}`,
    reservado: 'reservado na carteira',
    cobrado: 'cobrado da reserva',
    linhaDoTempo: [
      { hora: '14:03:40', titulo: 'Pedido criado' },
      { hora: '14:03:40', titulo: 'Número obtido' },
      { hora: '14:03:42', titulo: 'SMS solicitado' },
      { hora: '14:06:12', titulo: 'Código recebido' },
      { hora: '14:06:12', titulo: 'Valor cobrado' },
    ],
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
