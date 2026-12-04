import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { marca } from './marca';
import type { SeoPagina } from './tipos';
import { pedidosSimultaneos, precoNiveisCentavos, recargaPix } from './valores';

export const conteudoComoFunciona = {
  seo: {
    titulo: 'Como funciona',
    descricao:
      'Como funciona um pedido no WabazSMS: recarga por Pix, nível, número brasileiro, código em tempo real e reserva devolvida se o SMS não chegar.',
    caminho: '/como-funciona',
  } satisfies SeoPagina,
  cabecalho: {
    sobretitulo: 'Como funciona',
    titulo: 'Um pedido, do Pix ao código.',
    destaque: 'Sem surpresa no meio.',
    introducao: `O que acontece em cada etapa de um pedido no ${marca.produto}, como a carteira guarda o seu dinheiro e como a sua equipe e o seu sistema entram no fluxo.`,
  },
  sobretituloPassos: 'Passo a passo',
  linhaDoTempo: {
    sobretitulo: 'Acompanhamento',
    titulo: 'Cada etapa do pedido, com o horário.',
    subtitulo:
      'As etapas aparecem ao vivo, com o horário de cada uma. Ninguém precisa atualizar a página para saber se o código chegou.',
    // REVISAR ANTES DE PUBLICAR: P12 — horários ilustrativos; o tempo até o código não é medido
    etapas: [
      { hora: '14:03:40', titulo: 'Criado', texto: 'O valor do nível fica reservado na carteira.' },
      {
        hora: '14:03:42',
        titulo: 'Número obtido',
        texto: 'O número brasileiro aparece na tela, pronto para copiar.',
      },
      {
        hora: '14:03:42',
        titulo: 'Aguardando código',
        texto:
          'Use o número no WhatsApp. Enquanto a janela estiver aberta e o fornecedor permitir, dá para pedir um novo SMS.',
      },
      {
        hora: '14:06:12',
        titulo: 'Código recebido',
        texto: 'O código aparece na tela e a reserva vira cobrança.',
      },
      {
        hora: '14:06:12',
        titulo: 'Concluído',
        texto: 'O pedido vai para o histórico, com filtros por status, nível, período e pessoa.',
      },
    ],
    finais: {
      titulo: 'E quando o código não chega',
      itens: [
        {
          titulo: 'Expirado',
          texto:
            'A janela fechou sem código: o pedido é cancelado no fornecedor e a reserva volta inteira.',
        },
        {
          titulo: 'Cancelado',
          texto:
            'Você cancela um pedido sem código depois do tempo mínimo do fornecedor, também com a reserva de volta.',
        },
      ],
    },
  },
  carteira: {
    sobretitulo: 'Carteira',
    titulo: 'Uma carteira em reais para o time inteiro.',
    texto: `Recarga por Pix de ${formatarDinheiro(recargaPix.minimoCentavos)} a ${formatarDinheiro(recargaPix.maximoCentavos)}, com QR Code e Pix Copia e Cola. O pedido reserva o valor; o código transforma a reserva em cobrança; a falha devolve.`,
    itens: [
      'Saldo disponível e saldo reservado separados',
      'Crédito só depois do pagamento confirmado, uma vez por pagamento',
      'Extrato com filtros e exportação em CSV',
      'Saldo sem validade (e sem devolução em dinheiro)',
    ],
    mockup: {
      rotuloDisponivel: 'Disponível',
      disponivel: formatarDinheiro(48100),
      rotuloReservado: 'Reservado',
      reservado: formatarDinheiro(precoNiveisCentavos.gold),
      lancamentos: [
        { descricao: 'Recarga Pix', valor: `+ ${formatarDinheiro(20000)}`, tipo: 'credito' },
        {
          descricao: 'Pedido Gold · reserva',
          valor: `− ${formatarDinheiro(precoNiveisCentavos.gold)}`,
          tipo: 'reserva',
        },
        {
          descricao: 'Pedido Silver · devolvido',
          valor: `+ ${formatarDinheiro(precoNiveisCentavos.silver)}`,
          tipo: 'credito',
        },
      ],
      legenda: 'Ilustração',
    },
  },
  equipe: {
    sobretitulo: 'Equipe e integração',
    titulo: 'Feito para quem opera em escala.',
    itens: [
      {
        titulo: 'Organizações',
        texto: `Carteira, pedidos, BMs e landings pertencem à organização. Até ${String(pedidosSimultaneos)} pedidos em andamento ao mesmo tempo.`,
      },
      {
        titulo: 'Perfis',
        texto:
          'Admin gerencia tudo. Operador compra e ativa números. Financeiro recarrega e lê o extrato.',
      },
      {
        titulo: 'API e webhooks',
        texto:
          'API versionada e documentada, chaves por escopo e eventos de pedido assinados com HMAC-SHA256.',
      },
    ],
    // REVISAR ANTES DE PUBLICAR: P13 — exemplo de chamada da API: rota e campos de pedido ainda não implementados na API
    codigo: {
      titulo: 'Exemplo de pedido pela API',
      linhas: [
        'POST /v1/pedidos',
        'Authorization: Bearer <sua-chave>',
        'Idempotency-Key: 0193b3c2-…',
        '',
        '{ "nivel": "gold" }',
      ],
      evento: 'webhook → pedido.atualizado · código recebido',
    },
  },
} as const;
