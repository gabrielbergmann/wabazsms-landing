import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { metaAprovada } from './estado-meta';
import { marca } from './marca';
import type { SeoPagina } from './tipos';
import { bonusBoasVindas, janelaMinutos, precoDddCentavos, recargaPix } from './valores';

// Copy V2.1 (copy2.md). Onde há duas versões, `metaAprovada` escolhe: false = (a) "em breve",
// true = (b) direta. Cada bloco dos textos de WABA e BMs tem a mesma marcação nas duas.

export const conteudoInicio = {
  seo: {
    // REVISAR ANTES DE PUBLICAR: P33 — anuncia como "em breve" recursos de WABA e BMs que ainda estão em rascunho (sem data)
    // REVISAR ANTES DE PUBLICAR: P31 — versão (b): só depois do App Review da Meta e do ok do Gabriel
    // REVISAR ANTES DE PUBLICAR: P32 — versão (b): status, qualidade e limite das BMs; só depois do App Review da Meta
    titulo: 'Número virtual para WhatsApp, ativado na sua WABA',
    // REVISAR ANTES DE PUBLICAR: P21 — afirma a ativação direta na WABA (em rascunho; depende do App Review da Meta) sem "em breve", por decisão do time em 07/12/2026
    // REVISAR ANTES DE PUBLICAR: P08 — "você só paga quando o código chega": regra de cobrança do RF-PED-05; revisar a redação com o jurídico
    // REVISAR ANTES DE PUBLICAR: P35 — preço por número por DDD (decisão do Miguel, 16/12/2026)
    // REVISAR ANTES DE PUBLICAR: P41 — compra em lote; recurso em lançamento
    descricao: `Número virtual brasileiro para WhatsApp a ${formatarDinheiro(precoDddCentavos.aleatorio).replace(',00', '')}, ativado direto na sua WABA, também em lote. Você só paga quando o código chega.`,
    caminho: '/',
  } satisfies SeoPagina,
  hero: {
    assinatura: 'PARA QUEM OPERA BM E WABA',
    titulo: 'Número virtual para WhatsApp, ativado direto na sua WABA.',
    destaque: 'Sem copiar e colar código.',
    // REVISAR ANTES DE PUBLICAR: P21 — afirma a ativação direta na WABA (em rascunho; depende do App Review da Meta) sem "em breve", por decisão do time em 07/12/2026
    // REVISAR ANTES DE PUBLICAR: P08 — "você só é cobrado quando o código chega": regra de cobrança do RF-PED-05; revisar a redação com o jurídico
    subtitulo:
      'Para quem opera várias BMs: número, código, ativação e status de cada BM num painel só. Você só é cobrado quando o código chega.',
    chamadaSecundaria: { rotulo: 'Ver como funciona', caminho: '/como-funciona' },
    garantias: [
      // REVISAR ANTES DE PUBLICAR: P35 — preço por número por DDD (decisão do Miguel, 16/12/2026)
      `${formatarDinheiro(precoDddCentavos.aleatorio)} por número, ${formatarDinheiro(precoDddCentavos.fixo)} com DDD fixo`,
      // REVISAR ANTES DE PUBLICAR: P37 — bônus de boas-vindas de R$ 10 no primeiro depósito
      `${formatarDinheiro(bonusBoasVindas.valorCentavos).replace(',00', '')} de bônus no primeiro depósito`,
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
    nivel: 'DDD aleatório',
    rotuloValor: `Valor · ${formatarDinheiro(precoDddCentavos.aleatorio)}`,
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
    notaJanela: 'até o código chegar',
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
      // REVISAR ANTES DE PUBLICAR: P15 — janela de 20 minutos e "R$ 0" sem código (RF-PED-05); confirmar que vale para DDD aleatório e DDD fixo
      { valor: `${String(janelaMinutos)} min`, rotulo: 'de janela para o código chegar' },
      { valor: 'R$ 0', rotulo: 'cobrado quando o código não chega' },
      {
        valor: formatarDinheiro(recargaPix.minimoCentavos).replace(',00', ''),
        rotulo: 'de recarga mínima por Pix, com saldo sem validade',
      },
      // REVISAR ANTES DE PUBLICAR: P37 — bônus de boas-vindas de R$ 10 no primeiro depósito, válido por 7 dias
      {
        valor: formatarDinheiro(bonusBoasVindas.valorCentavos).replace(',00', ''),
        rotulo: 'de bônus no primeiro depósito',
      },
    ],
  },
  jeitoAntigo: {
    sobretitulo: 'O jeito antigo',
    titulo: 'Um login por site. Um código copiado à mão. Uma aba por BM.',
    subtitulo:
      'Quem opera várias BMs conhece a rotina: saldo preso em cada painel, número que não recebe o SMS e o código colado na Meta, BM por BM.',
    antes: {
      titulo: 'Antes',
      abas: [
        { nome: 'Site A', alerta: 'Saldo: US$ 3,17' },
        { nome: 'Site B', alerta: 'Sem número disponível' },
        { nome: 'Site C', alerta: 'SMS não chegou' },
        { nome: 'Site D', alerta: 'Sessão expirada' },
      ],
      itens: [
        'Comprar o número em vários sites, com um login e um saldo em cada um',
        'Número que não recebe o código, e o saldo fica preso lá',
        'Copiar o código do painel e colar na Meta, BM por BM',
        'Abrir cada BM numa aba para ver status, qualidade e limite',
        'Voltar ao site sempre que o número não funciona',
      ],
    },
    depois: {
      titulo: `Com o ${marca.produto}`,
      resumo: '1 painel · BMs, números e carteira',
      // REVISAR ANTES DE PUBLICAR: P12 — pedidos, números e código ilustrativos
      pedidos: [
        { nivel: 'DDD 11', numero: '9●●●●-2048', estado: 'Código 318 462', tom: 'entregue' },
        { nivel: 'DDD 31', numero: '9●●●●-7731', estado: 'Aguardando SMS', tom: 'aguardando' },
        { nivel: 'DDD 21', numero: '9●●●●-0954', estado: 'Reserva devolvida', tom: 'devolvido' },
      ],
      itens: metaAprovada
        ? [
            'O número comprado entra cadastrado na sua BM',
            'O código é confirmado na WABA sem você copiar',
            'Status, qualidade e limite de cada BM no mesmo painel',
            'Sem código na janela, a reserva volta inteira',
          ]
        : [
            'Um login, uma carteira e o DDD que você escolher',
            'Sem código na janela, a reserva volta inteira',
            'Em breve: número cadastrado direto na WABA, sem copiar e colar',
            'Em breve: status, qualidade e limite de cada BM no mesmo painel',
          ],
    },
  },
  valor: {
    sobretitulo: 'Por que não um número avulso',
    titulo: 'Não é só o número. É a operação inteira num painel.',
    // REVISAR ANTES DE PUBLICAR: P25 — justificativa de valor sem citar preço de terceiros; hipótese de posicionamento (copy2.md)
    texto:
      'Num site avulso, você compra o número e resolve o resto em outras abas. No WabazSMS, a compra, a ativação, as BMs e a verificação da empresa ficam no mesmo lugar.',
    recursos: [
      {
        icone: 'numero',
        titulo: 'Um número ou um lote inteiro',
        // REVISAR ANTES DE PUBLICAR: P41 — compra em lote; recurso em lançamento
        texto: `Um número ou dezenas de uma vez, com DDD aleatório ou fixo. O código aparece na tela e, sem código em ${String(janelaMinutos)} min, a reserva volta.`,
        link: { rotulo: 'Ver preços', caminho: '/precos' },
      },
      {
        icone: 'waba',
        titulo: 'Ativação direta na WABA',
        // REVISAR ANTES DE PUBLICAR: P31 — versão (b): ativação direta na WABA, só depois do App Review da Meta e do ok do Gabriel
        texto: metaAprovada
          ? 'O número comprado entra na sua WABA e o código é confirmado na Meta, sem copiar e colar.'
          : 'Em breve: o número comprado vai entrar na sua WABA com o código confirmado na Meta, sem copiar e colar.',
        link: { rotulo: 'Como a ativação funciona', caminho: '#ativacao-waba' },
      },
      {
        icone: 'bms',
        titulo: 'Visão geral das suas BMs',
        // REVISAR ANTES DE PUBLICAR: P32 — versão (b): BMs, WABAs, números, limite e qualidade vindos da Meta; só depois do App Review
        texto: metaAprovada
          ? 'Conectado à Meta: cada BM, WABA e número num painel só, com o limite de disparo e a qualidade de cada um.'
          : 'Em breve, conectado à Meta: cada BM, WABA e número num painel só, com o limite de disparo e a qualidade de cada um.',
        link: { rotulo: 'Ver o painel de BMs', caminho: '#bms' },
      },
      {
        icone: 'restricao',
        titulo: 'BM com restrição em destaque',
        // REVISAR ANTES DE PUBLICAR: P40 — BM com restrição da Meta marcada no painel; depende dos dados que a API da Meta expõe e do App Review
        texto:
          'BM com restrição da Meta ou pedindo reautorização aparece marcada, antes de você tentar ativar um número nela.',
        link: { rotulo: 'Ver o painel de BMs', caminho: '#bms' },
      },
      {
        icone: 'landing',
        titulo: 'Landing para verificar a BM',
        // REVISAR ANTES DE PUBLICAR: P23 — landing de verificação; recurso em rascunho, "apoia, não garante"
        selo: 'Em breve',
        texto:
          'Uma página institucional da empresa, com Política de Privacidade e Termos, montada por um formulário guiado para a verificação na Meta.',
        link: { rotulo: 'Ver a landing de verificação', caminho: '#verificacao-bm' },
      },
      {
        icone: 'carteira',
        titulo: 'Carteira para a equipe',
        // REVISAR ANTES DE PUBLICAR: P36 — bônus por depósito; o app ainda não aplica
        texto:
          'Pix com bônus por depósito, extrato de cada pedido e acesso por perfis para quem opera com você.',
        link: { rotulo: 'Ver carteira e acesso', caminho: '#carteira-acesso' },
      },
    ] satisfies readonly {
      icone: 'numero' | 'waba' | 'bms' | 'restricao' | 'landing' | 'carteira';
      titulo: string;
      texto: string;
      selo?: string;
      link: { rotulo: string; caminho: string };
    }[],
  },
  perguntas: {
    sobretitulo: 'Antes de criar a conta',
    titulo: 'As perguntas que todo operador faz.',
    verTodas: 'Ver todas as perguntas',
  },
} as const;
