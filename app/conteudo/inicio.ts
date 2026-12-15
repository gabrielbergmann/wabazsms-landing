import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { metaAprovada } from './estado-meta';
import { marca } from './marca';
import type { SeoPagina } from './tipos';
import { janelaMinutos, recargaPix, tentativasPorNivel } from './valores';

// Copy V2.1 (copy2.md). Onde há duas versões, `metaAprovada` escolhe: false = (a) "em breve",
// true = (b) direta. Cada bloco dos textos de WABA e BMs tem a mesma marcação nas duas.

export const conteudoInicio = {
  seo: {
    // REVISAR ANTES DE PUBLICAR: P33 — anuncia como "em breve" recursos de WABA e BMs que ainda estão em rascunho (sem data)
    // REVISAR ANTES DE PUBLICAR: P31 — versão (b): só depois do App Review da Meta e do ok do Gabriel
    // REVISAR ANTES DE PUBLICAR: P32 — versão (b): status, qualidade e limite das BMs; só depois do App Review da Meta
    titulo: 'Número virtual para WhatsApp, ativado na sua WABA',
    // REVISAR ANTES DE PUBLICAR: P21 — afirma a ativação direta na WABA (em rascunho; depende do App Review da Meta) sem "em breve", por decisão do time em 07/12/2026
    // REVISAR ANTES DE PUBLICAR: P08 — "você só é cobrado quando o código chega": regra de cobrança do RF-PED-05; revisar a redação com o jurídico
    descricao:
      'Números brasileiros para WhatsApp que entram direto na sua WABA, sem copiar código. Você só é cobrado quando o código chega.',
    caminho: '/',
  } satisfies SeoPagina,
  hero: {
    assinatura: 'NÚMEROS VIRTUAIS BRASILEIROS PARA WHATSAPP',
    titulo: 'Compre o número e ative direto na sua WABA.',
    destaque: 'Sem copiar e colar código.',
    // REVISAR ANTES DE PUBLICAR: P21 — afirma a ativação direta na WABA (em rascunho; depende do App Review da Meta) sem "em breve", por decisão do time em 07/12/2026
    // REVISAR ANTES DE PUBLICAR: P08 — "você só é cobrado quando o código chega": regra de cobrança do RF-PED-05; revisar a redação com o jurídico
    subtitulo:
      'Para quem opera várias BMs: número, código, ativação e status de cada BM num painel só. Você só é cobrado quando o código chega.',
    chamadaSecundaria: { rotulo: 'Ver como funciona', caminho: '/como-funciona' },
    garantias: [
      `Pix pelo Mercado Pago, a partir de ${formatarDinheiro(recargaPix.minimoCentavos)}`,
      'Código na tela, sem instalar nada',
      // REVISAR ANTES DE PUBLICAR: P15 — janela de 20 minutos e reserva devolvida sem código (RF-PED-05)
      `Sem código em ${String(janelaMinutos)} min, a reserva volta`,
    ],
  },
  // REVISAR ANTES DE PUBLICAR: P12 — demonstração ilustrativa: número, código, identificador e horários fictícios; contagem não medida
  demo: {
    rotulo: `Demonstração animada, com dados fictícios, de um pedido no app do ${marca.produto}: o pedido é criado, o número brasileiro aparece, a janela corre enquanto o sistema aguarda o código, o código chega, o valor reservado vira cobrança e o número é conectado na WABA da BM.`,
    legenda: 'Um pedido no app, do número à BM. Dados fictícios.',
    endereco: 'app-sms.gowabaz.com/pedidos/4821',
    rotuloPedido: 'Pedido #4821',
    nivel: 'Gold',
    // Sem preço: a página não cita valor por nível (P03); o valor aparece no app antes da compra.
    rotuloValor: 'Valor do nível',
    etapas: [
      'Criado',
      'Número obtido',
      'Aguardando código',
      'Código recebido',
      'Ativando na WABA',
      'Concluído',
    ],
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
    // REVISAR ANTES DE PUBLICAR: P21 — ativação na WABA mostrada como concluída na demonstração (BM e WABA fictícias)
    ativacao: {
      rotulo: 'Ativação na WABA',
      bm: 'Sua Agência · WABA Atendimento',
      emEspera: 'Aguarda o código',
      ativando: 'Confirmando o código na Meta…',
      sucesso: 'Número conectado na BM',
    },
    // Cada passo fica marcado a partir da etapa indicada.
    linhaDoTempo: [
      { hora: '14:03:40', titulo: 'Pedido criado', etapa: 'nivel' },
      { hora: '14:03:40', titulo: 'Número obtido', etapa: 'numero' },
      { hora: '14:06:12', titulo: 'Código recebido', etapa: 'codigo' },
      { hora: '14:06:12', titulo: 'Valor cobrado', etapa: 'codigo' },
      { hora: '14:06:15', titulo: 'Número registrado na WABA', etapa: 'concluido' },
    ],
    pausar: 'Pausar demonstração',
    retomar: 'Retomar demonstração',
  },
  fatos: {
    titulo: `O ${marca.produto} em quatro fatos`,
    itens: [
      // REVISAR ANTES DE PUBLICAR: P15 — janela de 20 minutos e "R$ 0" sem código (RF-PED-05); confirmar que vale para todos os níveis e fornecedores
      { valor: `${String(janelaMinutos)} min`, rotulo: 'de janela para o código chegar' },
      { valor: 'R$ 0', rotulo: 'cobrado quando o código não chega' },
      {
        valor: formatarDinheiro(recargaPix.minimoCentavos).replace(',00', ''),
        rotulo: 'de recarga mínima por Pix, com saldo sem validade',
      },
      // REVISAR ANTES DE PUBLICAR: P04 — até 3 tentativas no Gold, com troca automática de fornecedor
      {
        valor: `até ${String(tentativasPorNivel.gold)}`,
        rotulo: 'tentativas no Gold, com troca automática de fornecedor',
      },
    ],
  },
  jeitoAntigo: {
    sobretitulo: 'O jeito antigo',
    titulo: 'Um site por fornecedor. Um código copiado à mão. Uma aba por BM.',
    subtitulo:
      'Quem opera várias BMs conhece a rotina: saldo preso em cada painel, número que não recebe o SMS e o código colado na Meta, BM por BM.',
    antes: {
      titulo: 'Antes',
      abas: [
        { nome: 'Fornecedor A', alerta: 'Saldo: US$ 3,17' },
        { nome: 'Fornecedor B', alerta: 'Sem número disponível' },
        { nome: 'Fornecedor C', alerta: 'SMS não chegou' },
        { nome: 'Fornecedor D', alerta: 'Sessão expirada' },
      ],
      itens: [
        'Comprar o número em um fornecedor, com um login e um saldo por site',
        'Número que não recebe o código, e o saldo fica preso lá',
        'Copiar o código do painel e colar na Meta, BM por BM',
        'Abrir cada BM numa aba para ver status, qualidade e limite',
        'Voltar ao fornecedor sempre que o número não funciona',
      ],
    },
    depois: {
      titulo: `Com o ${marca.produto}`,
      resumo: '1 painel · BMs, números e carteira',
      // REVISAR ANTES DE PUBLICAR: P12 — pedidos, números e código ilustrativos
      pedidos: [
        { nivel: 'Gold', numero: '9●●●●-2048', estado: 'Código 318 462', tom: 'entregue' },
        { nivel: 'Silver', numero: '9●●●●-7731', estado: 'Aguardando SMS', tom: 'aguardando' },
        { nivel: 'Bronze', numero: '9●●●●-0954', estado: 'Reserva devolvida', tom: 'devolvido' },
      ],
      itens: metaAprovada
        ? [
            'O número comprado entra cadastrado na sua BM',
            'O código é confirmado na WABA sem você copiar',
            'Status, qualidade e limite de cada BM no mesmo painel',
            'Sem código na janela, a reserva volta inteira',
          ]
        : [
            'Um login, uma carteira e o número escolhido entre vários fornecedores',
            'Sem código na janela, a reserva volta inteira',
            'Em breve: número cadastrado direto na WABA, sem copiar e colar',
            'Em breve: status, qualidade e limite de cada BM no mesmo painel',
          ],
    },
  },
  valor: {
    sobretitulo: 'Por que não um número avulso',
    titulo: 'O que vem junto com cada número.',
    // REVISAR ANTES DE PUBLICAR: P25 — justificativa de valor sem citar preço; hipótese de posicionamento (copy2.md)
    texto:
      'Um site avulso entrega um código. Aqui, cada pedido também traz a escolha automática do fornecedor, a carteira com extrato, a reserva devolvida e a ligação com as suas BMs.',
    itens: [
      'O fornecedor é escolhido pelo nível, sem você trocar de site',
      'Uma carteira em reais, com extrato dos pedidos exportável',
      'Login com duas etapas e acesso por perfis',
      'Reserva devolvida quando o código não chega',
    ],
    aviso: 'Se você só precisa de um código de vez em quando, um número avulso pode servir.',
  },
  perguntas: {
    sobretitulo: 'Antes de criar a conta',
    titulo: 'As perguntas que todo operador faz.',
    verTodas: 'Ver todas as perguntas',
  },
} as const;
