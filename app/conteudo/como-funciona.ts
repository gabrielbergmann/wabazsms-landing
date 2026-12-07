import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { metaAprovada } from './estado-meta';
import type { SeoPagina } from './tipos';
import { pedidosSimultaneos, precoNiveisCentavos } from './valores';

// Copy V2.1 (copy2.md). Onde há duas versões, `metaAprovada` escolhe: false = (a), true = (b).
export const conteudoComoFunciona = {
  seo: {
    // REVISAR ANTES DE PUBLICAR: P16 — o pedido escolhe o fornecedor; roteamento pronto, pedidos ainda em rascunho
    titulo: 'Como funciona o pedido de número no WabazSMS',
    descricao:
      'Do Pix ao código: um pedido escolhe o fornecedor, o código aparece na tela e a reserva volta se ele não chegar. Carteira, equipe e API.',
    caminho: '/como-funciona',
  } satisfies SeoPagina,
  cabecalho: {
    sobretitulo: 'Como funciona',
    titulo: 'Um pedido, do Pix ao código.',
    destaque: metaAprovada ? 'Do código à WABA.' : 'E, em breve, até a WABA.',
    introducao:
      'O que acontece em cada etapa de um pedido, como a carteira guarda o seu dinheiro e como a sua equipe e o seu sistema entram no fluxo.',
  },
  sobretituloPassos: 'Passo a passo',
  linhaDoTempo: {
    sobretitulo: 'Acompanhamento',
    titulo: 'Cada etapa do pedido, com o horário.',
    subtitulo:
      'As etapas aparecem ao vivo. Você não precisa atualizar a página para saber se o código chegou.',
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
    titulo: 'Uma carteira em reais para a operação.',
    // REVISAR ANTES DE PUBLICAR: P19 — carteira por Pix, saldo sem validade e sem devolução em dinheiro; extrato dos pedidos exportável em CSV
    texto:
      'Recarga por Pix, com QR Code e Pix Copia e Cola. O pedido reserva o valor; o código transforma a reserva em cobrança; a falha devolve.',
    itens: [
      'Saldo disponível e saldo reservado separados',
      'Crédito só depois do pagamento confirmado, uma vez por pagamento',
      'Extrato dos pedidos da carteira, com filtros e exportação em CSV',
      'Saldo sem validade e sem devolução em dinheiro',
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
      legenda: 'Exemplo ilustrativo',
    },
  },
  equipe: {
    sobretitulo: 'Equipe e integração',
    titulo: 'Para quem opera com mais de uma pessoa.',
    itens: [
      {
        titulo: 'Organizações',
        // REVISAR ANTES DE PUBLICAR: P26 — até 30 pedidos em andamento por organização (RF-PED-10); pode mudar
        texto: `Carteira, pedidos, BMs e páginas de verificação pertencem à organização. Até ${String(pedidosSimultaneos)} pedidos em andamento ao mesmo tempo.`,
      },
      {
        titulo: 'Perfis de acesso',
        // REVISAR ANTES DE PUBLICAR: P20 — perfis Admin, Operador e Financeiro como acesso, sem controle de gasto por pessoa (decisão do Miguel, 07/12/2026)
        texto: 'Admin, Operador e Financeiro. Cada pessoa entra com o perfil que a tarefa pede.',
      },
      {
        titulo: 'API e webhooks (em breve)',
        // REVISAR ANTES DE PUBLICAR: P24 — API versionada, chaves por escopo e webhooks assinados; em rascunho
        texto: 'API versionada, chaves por escopo e eventos de pedido assinados.',
      },
    ],
    // REVISAR ANTES DE PUBLICAR: P13 — exemplo de chamada da API: rota e campos de pedido ainda não implementados na API
    codigo: {
      legenda: 'Exemplo ilustrativo. API em desenvolvimento.',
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
