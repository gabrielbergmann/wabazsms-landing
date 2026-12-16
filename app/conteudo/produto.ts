import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { metaAprovada } from './estado-meta';
import { conteudoGlobal } from './global';
import { marca } from './marca';
import {
  janelaMinutos,
  pedidosSimultaneos,
  planosLanding,
  precoDddCentavos,
  recargaPix,
} from './valores';

// Seções usadas em mais de uma página (copy V2.1, copy2.md). Fatos do PRD; promessas e números vêm
// de valores.ts. Onde há duas versões, `metaAprovada` escolhe: false = (a) "em breve", true = (b).

const minimo = formatarDinheiro(recargaPix.minimoCentavos);

export const conteudoPassos = {
  sobretitulo: 'Como funciona',
  titulo: 'Reservado na compra, cobrado na entrega.',
  // REVISAR ANTES DE PUBLICAR: P29 — "sem chip físico": o número é virtual, não é linha de celular; trocar por "sem comprar chip" se o time preferir
  subtitulo:
    'Quatro passos, do Pix ao código. Sem chip físico, sem BM obrigatória e sem instalar nada.',
  passos: [
    {
      id: 'recarga',
      titulo: 'Recarregue por Pix',
      // REVISAR ANTES DE PUBLICAR: P19 — carteira: Pix a partir de R$ 20,00, saldo sem validade e sem devolução em dinheiro
      texto: `Pelo Mercado Pago, a partir de ${minimo}. O saldo entra quando o pagamento é confirmado e não expira.`,
    },
    {
      id: 'ddd',
      titulo: 'Escolha o DDD',
      // REVISAR ANTES DE PUBLICAR: P35 — preço por número por DDD (decisão do Miguel, 16/12/2026)
      texto: `Aleatório por ${formatarDinheiro(precoDddCentavos.aleatorio)} ou o DDD que você quiser por ${formatarDinheiro(precoDddCentavos.fixo)}. O valor fica só reservado.`,
    },
    {
      id: 'numero',
      titulo: 'Receba o número',
      texto: 'O número brasileiro aparece na tela, pronto para copiar no WhatsApp.',
    },
    {
      id: 'codigo',
      titulo: 'Veja o código',
      // REVISAR ANTES DE PUBLICAR: P18 — código na tela assim que chega; o tempo real não é medido, sem prazo na copy
      // REVISAR ANTES DE PUBLICAR: P15 — sem código na janela, a reserva volta inteira (RF-PED-05)
      texto:
        'O SMS chega e o código aparece na tela. Sem código na janela, a reserva volta inteira.',
    },
  ],
  // Passo opcional, fora da grade de quatro: a ativação na WABA depende do App Review da Meta.
  opcional: {
    // REVISAR ANTES DE PUBLICAR: P33 — anuncia "em breve" a ativação na WABA, ainda em rascunho (sem data)
    // REVISAR ANTES DE PUBLICAR: P31 — versão (b): só depois do App Review da Meta e do ok do Gabriel
    titulo: metaAprovada ? 'Opcional: ative na WABA' : 'Em breve, opcional: ative na WABA',
    texto: metaAprovada
      ? 'Com a BM conectada, o número comprado é cadastrado na WABA e o código confirmado sem você copiar e colar. A Meta decide se aceita o número.'
      : 'Com a BM conectada, o número comprado será cadastrado na WABA e o código confirmado sem você copiar e colar. Depende da aprovação da Meta.',
  },
  miniaturas: {
    pix: { rotulo: 'Recarga Pix', valor: formatarDinheiro(10000), status: 'Confirmado' },
    ddds: ['Aleatório', 'DDD 11'],
    numero: { rotulo: 'Seu número', valor: '+55 11 9●●●●-2048' },
    codigo: { rotulo: 'Código', digitos: ['3', '1', '8', '4', '6', '2'], status: 'Recebido' },
  },
} as const;

export type QualidadeWaba = 'Alta' | 'Média' | 'Baixa';

export const conteudoGestaoBms = {
  // REVISAR ANTES DE PUBLICAR: P22 — gestão de BMs, status, qualidade e limite, sincronização a cada 6 h e alerta de reautorização; recurso em rascunho
  // REVISAR ANTES DE PUBLICAR: P33 — versão (a) anuncia "em breve" um recurso em rascunho (sem data)
  // REVISAR ANTES DE PUBLICAR: P32 — versão (b): status, qualidade e limite das BMs; só depois do App Review da Meta e do ok do Gabriel
  selo: metaAprovada ? null : 'Em breve · depende da aprovação da Meta',
  titulo: 'Painel das suas BMs: cada WABA e número num lugar só.',
  texto: metaAprovada
    ? 'Você conecta cada BM pelo cadastro oficial da Meta, sem compartilhar senha. O WabazSMS traz as WABAs, os números, a qualidade e o limite de mensagens de cada uma, e avisa quando uma BM pede reautorização.'
    : 'Você vai conectar cada BM pelo cadastro oficial da Meta, sem compartilhar senha. O WabazSMS vai trazer as WABAs, os números, a qualidade e o limite de mensagens de cada uma, e avisar quando uma BM pedir reautorização.',
  itens: [
    'Sem número para terminar o Embedded Signup? Compre um no WabazSMS e veja o código na tela durante o fluxo.',
    'Sincronização com a Meta a cada 6 horas e sempre que você pedir.',
    'BM que pede reautorização fica marcada e não recebe ativações até ser reautorizada.',
    // REVISAR ANTES DE PUBLICAR: P40 — BM com restrição da Meta marcada no painel; depende dos dados que a API da Meta expõe
    'BM com restrição da Meta aparece marcada, com o aviso no painel.',
    'Os dados de qualidade e limite vêm da Meta e podem mudar.',
  ],
  aviso: 'A decisão sobre cada número e cada conta é da Meta.',
  // Maquete com nomes e números fictícios (não são empresas reais).
  mockup: {
    legenda: metaAprovada
      ? 'Exemplo ilustrativo, dados fictícios.'
      : 'Exemplo ilustrativo, dados fictícios. Recurso em desenvolvimento.',
    rotulo:
      'Tela de BMs conectadas no app: duas BMs com WABAs, limite de mensagens, qualidade e números, e uma terceira BM marcada para reautorizar.',
    endereco: 'app-sms.gowabaz.com/meta/bms',
    titulo: 'BMs conectadas',
    resumo: '3 BMs · 4 WABAs',
    acao: 'Conectar BM',
    colunas: { waba: 'WABA', limite: 'Limite / 24 h', qualidade: 'Qualidade', numeros: 'Números' },
    bms: [
      {
        nome: 'Sua Agência',
        status: 'Conectada',
        atencao: false,
        detalhe: 'Sincronizada há 18 min',
        wabas: [
          { nome: 'Atendimento', limite: '100 mil', qualidade: 'Alta', numeros: '5' },
          { nome: 'Campanhas', limite: '10 mil', qualidade: 'Média', numeros: '3' },
        ],
      },
      {
        nome: 'Cliente Varejo',
        status: 'Conectada',
        atencao: false,
        detalhe: 'Sincronizada há 2 h',
        wabas: [
          { nome: 'Vendas', limite: 'Ilimitado', qualidade: 'Alta', numeros: '4' },
          { nome: 'Pós-venda', limite: '2 mil', qualidade: 'Alta', numeros: '1' },
        ],
      },
      {
        nome: 'Cliente Saúde',
        status: 'Reautorizar',
        atencao: true,
        detalhe: 'Ativações pausadas até a reautorização',
        wabas: [],
      },
    ] satisfies readonly {
      nome: string;
      status: string;
      atencao: boolean;
      detalhe: string;
      wabas: readonly { nome: string; limite: string; qualidade: QualidadeWaba; numeros: string }[];
    }[],
  },
} as const;

export const conteudoAtivacaoWaba = {
  // REVISAR ANTES DE PUBLICAR: P21 — ativação na WABA: o número entra na WABA e o código é confirmado sozinho; depende da permissão whatsapp_business_messaging no App Review da Meta (DP-12)
  // REVISAR ANTES DE PUBLICAR: P33 — versão (a) anuncia "em breve" um recurso em rascunho (sem data)
  // REVISAR ANTES DE PUBLICAR: P31 — versão (b): só depois do App Review da Meta e do ok do Gabriel
  selo: metaAprovada ? 'Para quem tem BM' : 'Em breve · depende da aprovação da Meta',
  titulo: 'Da compra à WABA, sem copiar e colar o código.',
  texto: metaAprovada
    ? 'Conecte a BM pelo Embedded Signup, o cadastro oficial da Meta. Na compra, marque “ativar na WABA” e informe o nome de exibição: o WabazSMS adiciona o número, pede o SMS à Meta, captura o código e confirma. Você não toca no código.'
    : 'Está em desenvolvimento e depende de a Meta aprovar o nosso aplicativo. Quando liberar, você conecta a BM pelo Embedded Signup, o cadastro oficial da Meta, e marca “ativar na WABA” na compra. O WabazSMS adiciona o número, pede o SMS à Meta, captura o código e confirma. Você não toca no código.',
  rotuloFluxo: metaAprovada
    ? 'O que acontece depois de comprar'
    : 'Como vai funcionar depois de comprar',
  origem: marca.produto,
  destino: 'Meta · WABA',
  fluxo: [
    { titulo: 'Número adicionado na WABA', detalhe: 'com o nome de exibição que você informou' },
    { titulo: 'SMS pedido à Meta', detalhe: 'direto pela API da Meta' },
    { titulo: 'Código capturado', detalhe: 'assim que o SMS chega' },
    { titulo: 'Código confirmado na Meta', detalhe: 'sem copiar, sem colar' },
    { titulo: 'Número registrado', detalhe: 'com PIN de verificação em duas etapas' },
  ],
  itens: [
    'Comprar número não exige BM. A ativação é opcional, pedido a pedido.',
    'Se a Meta recusar uma etapa, você vê o motivo em português claro.',
  ],
  // REVISAR ANTES DE PUBLICAR: P29 — número virtual pode falhar na verificação; a Meta lista VoIP como "not recommended" para código por SMS
  // REVISAR ANTES DE PUBLICAR: P28 — operar a WABA de um cliente depende da regra da Meta; a copy não promete
  aviso:
    'A Meta decide se aceita o número, e número virtual pode falhar na verificação. O WabazSMS não garante a aprovação e não é um produto da Meta nem do WhatsApp.',
} as const;

export const conteudoLandingVerificacao = {
  // REVISAR ANTES DE PUBLICAR: P23 — landing de verificação, prazos de 24/48/72 h e "apoia, não garante"; recurso em rascunho, sem preço na copy (valores vêm do painel)
  selo: 'Em breve · verificação da empresa',
  titulo: 'A Meta pode pedir o site da empresa. Monte uma página institucional temporária.',
  texto:
    'Um formulário guiado, modelos prontos e Política de Privacidade e Termos gerados com os dados da empresa. A página fica no ar pelo prazo escolhido e sai sozinha no fim.',
  rotuloPlanos: 'Prazos da publicação',
  planos: planosLanding.map((plano) => ({
    horas: String(plano.horas),
    prazo: `${String(plano.horas)} horas`,
  })),
  cobranca: 'Pago com o saldo da carteira, no ato da publicação.',
  itens: [
    'Renove somando o novo prazo ao vencimento.',
    'Aviso no app quando a página estiver perto de vencer.',
    'Só os campos do formulário são publicados: nada de código de terceiros.',
  ],
  aviso: 'A página apoia a verificação. A aprovação é decisão da Meta e não é garantida.',
  mockup: {
    legenda: 'Exemplo ilustrativo. Recurso em desenvolvimento.',
    endereco: 'suaempresa.lp.cronn.dev',
    empresa: 'Sua Empresa Ltda',
    menu: ['Sobre', 'Serviços', 'Contato'],
    titulo: 'Atendimento que resolve.',
    texto: 'Página institucional com CNPJ, endereço, contato e políticas.',
    // Dados fictícios da maquete (não é empresa real).
    detalhes: [
      { rotulo: 'CNPJ', valor: '00.000.000/0001-00' },
      { rotulo: 'Endereço', valor: 'Av. Exemplo, 100 · São Paulo, SP' },
      { rotulo: 'Contato', valor: 'contato@suaempresa.com.br' },
    ],
    rodape: ['Política de Privacidade', 'Termos de Uso', 'CNPJ'],
    status: 'No ar',
    restante: '47 h restantes',
  },
} as const;

export interface Regra {
  numero: string;
  titulo: string;
  texto: string;
}

export const conteudoRegras = {
  sobretitulo: 'Regras na mesa',
  titulo: 'As regras de cobrança, antes da compra.',
  subtitulo: 'As mesmas quatro aparecem no app antes de você confirmar cada pedido.',
  regras: [
    {
      numero: '01',
      // REVISAR ANTES DE PUBLICAR: P15 — sem código na janela, a reserva volta inteira (RF-PED-05); redação a revisar com o jurídico
      titulo: 'Sem código na janela, a reserva volta.',
      texto: `O valor fica reservado no pedido. Se o código não chegar em ${String(janelaMinutos)} minutos, a reserva volta inteira para a carteira.`,
    },
    {
      numero: '02',
      // REVISAR ANTES DE PUBLICAR: P27 — "código entregue é venda concluída", mesmo que a Meta recuse o número depois; regra de cobrança que consta nos Termos
      titulo: 'Código entregue é venda concluída.',
      texto:
        'Depois que o código chega, a compra está fechada, mesmo que a Meta recuse o número depois.',
    },
    {
      numero: '03',
      // REVISAR ANTES DE PUBLICAR: P19 — saldo sem validade e sem devolução em dinheiro; consta nos Termos
      titulo: 'Saldo não expira.',
      texto:
        'Fica na carteira até você usar e não é devolvido em dinheiro. Recarregue o que pretende gastar.',
    },
    {
      numero: '04',
      titulo: 'Só WhatsApp, só Brasil.',
      texto: 'Sem Telegram, banco ou gov.br, e sem números de outros países.',
    },
  ] satisfies readonly Regra[],
} as const;

export interface ItemSeguranca {
  titulo: string;
  texto: string;
}

export const conteudoSeguranca = {
  titulo: 'Carteira, equipe e segurança da conta.',
  itens: [
    {
      titulo: 'Carteira',
      texto: 'Saldo disponível e reservado, com extrato dos pedidos exportável em CSV.',
    },
    {
      // REVISAR ANTES DE PUBLICAR: P20 — acesso por perfis e duas etapas (estado "pronta"); sem destaque e sem controle de gasto por pessoa (decisão do Miguel, 07/12/2026)
      titulo: 'Acesso',
      texto:
        'Perfis Admin, Operador e Financeiro. Uma pessoa pode participar de mais de uma organização.',
    },
    {
      titulo: 'Duas etapas',
      texto: 'Login com aplicativo autenticador e códigos de recuperação.',
    },
    {
      // REVISAR ANTES DE PUBLICAR: P24 — API e webhooks assinados; recurso em rascunho
      titulo: 'API (em breve)',
      texto: 'Chaves com escopo e webhooks para ligar o seu sistema ao pedido de número.',
    },
  ] satisfies readonly ItemSeguranca[],
} as const;

export const conteudoChamadaFinal = {
  sobretitulo: 'Do número à WABA, num painel só.',
  // Conectar a BM é opcional (comprar não exige BM), então o título não pede a BM.
  titulo: 'Crie a conta e faça o primeiro pedido.',
  // REVISAR ANTES DE PUBLICAR: P31 — versão (b): só depois do App Review da Meta e do ok do Gabriel
  texto: metaAprovada
    ? 'Recarregue por Pix, escolha o DDD e, se tiver BM, ative o número direto na WABA. Você só é cobrado quando o código chega.'
    : 'Recarregue por Pix, escolha o DDD e veja o código na tela. Você só é cobrado quando o código chega.',
  garantias: [
    // REVISAR ANTES DE PUBLICAR: P37 — bônus de boas-vindas de R$ 10 no primeiro depósito
    'R$ 10 de bônus no primeiro depósito',
    'Sem código na janela, a reserva volta',
    'Saldo sem validade',
  ],
  observacao: conteudoGlobal.avisoPreco,
  microcopia: 'Você vê o valor antes de confirmar cada pedido.',
  // REVISAR ANTES DE PUBLICAR: P38 — indicação: 10% de cada depósito do indicado por 90 dias
  indicacao: { texto: 'Já usa? Indique e ganhe 10% de cada depósito.', caminho: '/#indicacao' },
  empresa: `O ${marca.produto} é da ${marca.empresa} e não é um produto da Meta nem do WhatsApp.`,
  duvida: 'Dúvida antes de recarregar?',
} as const;

// Compra em lote (lançamento, 16/12/2026): o mesmo pedido de sempre, para N números de uma vez.
export const conteudoCompraLote = {
  // REVISAR ANTES DE PUBLICAR: P41 — compra em lote: N números de uma vez, distribuídos entre WABAs, cada um com status próprio; recurso em lançamento
  selo: 'Novo · compra em lote',
  titulo: 'Números virtuais em lote: dez de uma vez, num pedido só.',
  // REVISAR ANTES DE PUBLICAR: P31 — versão (b): ativação direta na WABA, só depois do App Review da Meta e do ok do Gabriel
  texto: metaAprovada
    ? 'Escolha quantos números quer, o DDD e as WABAs de destino. O WabazSMS faz o processo de sempre em todos ao mesmo tempo: busca os números, espera os códigos e ativa cada um na sua WABA.'
    : 'Escolha quantos números quer e o DDD. O WabazSMS faz o processo de sempre em todos ao mesmo tempo: busca os números e mostra cada código assim que ele chega.',
  itens: [
    'Escolha a quantidade e o DDD, aleatório ou fixo, numa tela só',
    metaAprovada
      ? 'Distribua os números entre as WABAs das suas BMs'
      : 'Em breve: distribua os números entre as WABAs das suas BMs',
    'Cada número com status próprio: um atraso não trava o lote',
    // REVISAR ANTES DE PUBLICAR: P15 — sem código na janela, a reserva daquele número volta (RF-PED-05)
    `Sem código em ${String(janelaMinutos)} min, a reserva daquele número volta sozinha`,
  ],
  // REVISAR ANTES DE PUBLICAR: P26 — até 30 pedidos em andamento por organização (RF-PED-10); pode mudar
  limite: `Até ${String(pedidosSimultaneos)} números em andamento ao mesmo tempo, por organização.`,
  // REVISAR ANTES DE PUBLICAR: P12 — números, WABAs e horários ilustrativos
  mockup: {
    legenda: 'Exemplo ilustrativo, dados fictícios.',
    rotulo:
      'Animação de uma compra em lote no app: dez números com DDD aleatório, distribuídos entre três WABAs; cada linha passa sozinha por busca do número, espera do código, código recebido e ativação na WABA, e uma delas termina com a reserva devolvida.',
    endereco: 'app-sms.gowabaz.com/pedidos/lote/208',
    titulo: 'Lote #208',
    resumo: '10 números · DDD aleatório · 3 WABAs',
    rotuloProgresso: 'concluídos',
    colunas: { numero: 'Número', waba: 'WABA', status: 'Status' },
    status: {
      buscando: 'Buscando número',
      aguardando: 'Aguardando código',
      codigo: 'Código recebido',
      ativando: metaAprovada ? 'Ativando na WABA' : 'Confirmando',
      conectado: metaAprovada ? 'Conectado' : 'Concluído',
      devolvido: 'Reserva devolvida',
    },
    // Ritmos diferentes por linha: o lote anda junto, mas cada número no seu tempo.
    linhas: [
      { numero: '+55 11 9●●●●-2048', waba: 'Atendimento', inicio: 0, espera: 2 },
      { numero: '+55 21 9●●●●-7731', waba: 'Atendimento', inicio: 0, espera: 4 },
      { numero: '+55 31 9●●●●-0954', waba: 'Campanhas', inicio: 1, espera: 3 },
      { numero: '+55 41 9●●●●-6612', waba: 'Campanhas', inicio: 1, espera: 6 },
      { numero: '+55 51 9●●●●-3307', waba: 'Vendas', inicio: 1, espera: 2 },
      { numero: '+55 61 9●●●●-8840', waba: 'Vendas', inicio: 2, espera: 9, semCodigo: true },
      { numero: '+55 71 9●●●●-1275', waba: 'Atendimento', inicio: 2, espera: 5 },
      { numero: '+55 81 9●●●●-4419', waba: 'Campanhas', inicio: 2, espera: 3 },
      { numero: '+55 85 9●●●●-5096', waba: 'Vendas', inicio: 3, espera: 7 },
      { numero: '+55 19 9●●●●-2263', waba: 'Atendimento', inicio: 3, espera: 4 },
    ],
    pausar: 'Pausar demonstração',
    retomar: 'Retomar demonstração',
  },
} as const;
