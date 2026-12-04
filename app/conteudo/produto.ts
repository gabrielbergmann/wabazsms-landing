import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { conteudoGlobal } from './global';
import { marca } from './marca';
import { promessas } from './promessas';
import { planosLanding, precoNiveisCentavos, recargaPix } from './valores';

// Seções usadas em mais de uma página. Fatos do PRD; promessas vêm de promessas.ts e
// valores.ts, já marcadas (spec 002, ADR-001).

const minimo = formatarDinheiro(recargaPix.minimoCentavos);
const maximo = formatarDinheiro(recargaPix.maximoCentavos);

export const conteudoPassos = {
  sobretitulo: 'Como funciona',
  titulo: 'Reservado na compra, cobrado na entrega.',
  subtitulo:
    'Quatro passos, do Pix ao código. Sem chip físico, sem BM obrigatória e sem instalar nada.',
  passos: [
    {
      id: 'recarga',
      titulo: 'Recarregue por Pix',
      texto: `De ${minimo} a ${maximo} por recarga, pelo Mercado Pago. O saldo entra quando o pagamento é confirmado e não expira.`,
    },
    {
      id: 'nivel',
      titulo: 'Escolha o nível',
      texto:
        'Bronze, Silver ou Gold. Você vê o preço antes de confirmar, e o valor fica só reservado.',
    },
    {
      id: 'numero',
      titulo: 'Receba o número',
      texto:
        'O roteador escolhe o fornecedor pela estratégia do nível e o número brasileiro aparece na tela.',
    },
    {
      id: 'codigo',
      titulo: 'Veja o código',
      texto:
        'O SMS chega e o código aparece em tempo real. Sem código na janela, a reserva volta inteira.',
    },
  ],
  miniaturas: {
    pix: { rotulo: 'Recarga Pix', valor: formatarDinheiro(10000), status: 'Confirmado' },
    niveis: ['Bronze', 'Silver', 'Gold'],
    numero: { rotulo: 'Seu número', valor: '+55 11 9●●●●-2048' },
    codigo: { rotulo: 'Código', digitos: ['3', '1', '8', '4', '6', '2'], status: 'Recebido' },
  },
} as const;

export type QualidadeWaba = 'Alta' | 'Média' | 'Baixa';

export const conteudoGestaoBms = {
  // REVISAR ANTES DE PUBLICAR: P10 — conexão pelo Embedded Signup e sincronização dependem do App Review da Meta (DP-12)
  titulo: 'Conecte as BMs. Veja WABAs, números e limites num painel só.',
  texto:
    'Cada BM entra pelo Embedded Signup, o cadastro oficial da Meta, sem você compartilhar senha. O WabazSMS traz as WABAs, os números, a qualidade e o limite de mensagens de cada uma, e avisa quando uma BM pede reautorização.',
  itens: [
    'Sem número para terminar o Embedded Signup? Compre um no WabazSMS e veja o código na tela durante o fluxo.',
    'Sincronização com a Meta a cada 6 horas e sempre que você pedir.',
    'BM que pede reautorização fica marcada e não recebe ativações até ser reautorizada.',
  ],
  // Maquete com nomes e números fictícios (não são empresas reais).
  mockup: {
    rotulo:
      'Tela de BMs conectadas no app: duas BMs com WABAs, limite de mensagens, qualidade e números, e uma terceira BM marcada para reautorizar.',
    endereco: 'app.sms.cronn.dev/meta/bms',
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
  selo: 'Para quem tem BM',
  // REVISAR ANTES DE PUBLICAR: P10 — ativação na WABA depende da permissão whatsapp_business_messaging no App Review da Meta (DP-12)
  titulo: 'Pule o copiar e colar. O número entra na WABA já verificado.',
  texto:
    'Conecte a BM pelo Embedded Signup, o cadastro oficial da Meta. Na compra, marque “ativar na WABA” e informe o nome de exibição: o WabazSMS adiciona o número, pede o SMS à Meta, captura o código e confirma. Você não toca no código.',
  rotuloFluxo: 'O que acontece depois de comprar',
  origem: marca.produto,
  destino: 'Meta · WABA',
  fluxo: [
    { titulo: 'Número adicionado na WABA', detalhe: 'com o nome de exibição que você informou' },
    { titulo: 'SMS pedido à Meta', detalhe: 'direto pela API da Meta' },
    { titulo: 'Código capturado', detalhe: 'assim que o fornecedor recebe o SMS' },
    { titulo: 'Código confirmado na Meta', detalhe: 'sem copiar, sem colar' },
    { titulo: 'Número registrado', detalhe: 'com PIN de verificação em duas etapas' },
  ],
  itens: [
    'Comprar número não exige BM. A ativação é opcional, pedido a pedido.',
    'Se a Meta recusar uma etapa, você vê o motivo em português claro.',
  ],
} as const;

export const conteudoLandingVerificacao = {
  selo: 'Verificação da empresa',
  // REVISAR ANTES DE PUBLICAR: P11 — "em minutos" não é medido; depende de o cliente preencher o formulário
  titulo: 'A Meta quer ver o site da empresa. Publique um em minutos.',
  texto:
    'Formulário guiado, modelos prontos e Política de Privacidade e Termos gerados com os dados da empresa. A página vai ao ar num subdomínio próprio e sai sozinha no fim do prazo.',
  rotuloPlanos: 'Prazos da publicação',
  planos: planosLanding.map((plano) => ({
    horas: String(plano.horas),
    prazo: `${String(plano.horas)} horas`,
    preco: formatarDinheiro(plano.precoCentavos),
  })),
  cobranca: 'Pago com o saldo da carteira, no ato da publicação.',
  itens: [
    'Renove somando o novo prazo ao vencimento.',
    'Aviso no app quando a página estiver perto de vencer.',
    'Só os campos do formulário são publicados: nada de código de terceiros.',
  ],
  aviso: 'A landing apoia a verificação. A aprovação é decisão da Meta e não é garantida.',
  mockup: {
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
      titulo: `${promessas.semCodigoSemCobranca}.`,
      texto:
        'O valor fica reservado no pedido. Se o código não chegar dentro da janela, a reserva volta inteira para a carteira.',
    },
    {
      numero: '02',
      titulo: 'Código entregue é venda concluída.',
      texto:
        'Depois que o código chega, a compra está fechada, mesmo que a Meta recuse ou bana o número depois. O fornecedor também não devolve.',
    },
    {
      numero: '03',
      titulo: 'Saldo não expira.',
      texto:
        'Ele fica na carteira até você usar e não é devolvido em dinheiro. Recarregue o que pretende gastar.',
    },
    {
      numero: '04',
      titulo: 'Só WhatsApp, só Brasil.',
      texto: 'Um foco. Nada de Telegram, banco ou gov.br, nem números de outros países.',
    },
  ] satisfies readonly Regra[],
} as const;

export interface ItemSeguranca {
  titulo: string;
  texto: string;
}

export const conteudoSeguranca = {
  titulo: 'Uma carteira para o time. Cada compra com autor e hora.',
  itens: [
    {
      titulo: 'Perfis',
      texto: 'Admin, Operador e Financeiro. Quem compra não mexe no dinheiro.',
    },
    {
      titulo: 'Auditoria',
      texto: 'Compras, recargas e permissões registradas com autor, data e IP.',
    },
    {
      titulo: 'Extrato',
      texto: 'Uma carteira da organização, com extrato exportável em CSV.',
    },
    {
      titulo: 'Duas etapas',
      texto: 'Login com aplicativo autenticador e códigos de recuperação.',
    },
    {
      titulo: 'API',
      texto: 'Chaves com escopo e webhooks para ligar o seu sistema.',
    },
  ] satisfies readonly ItemSeguranca[],
  registro: {
    titulo: 'Trilha de auditoria',
    status: 'ao vivo',
    legenda: 'Ilustração',
    // REVISAR ANTES DE PUBLICAR: P12 — horários e valores ilustrativos; o tempo até o código não é medido
    linhas: [
      {
        hora: '14:02:11',
        autor: 'Financeiro',
        acao: 'Recarga Pix confirmada',
        valor: formatarDinheiro(20000),
      },
      {
        hora: '14:03:40',
        autor: 'Operador',
        acao: 'Pedido Gold criado',
        valor: `${formatarDinheiro(precoNiveisCentavos.gold)} reservado`,
      },
      { hora: '14:06:12', autor: 'Sistema', acao: 'Código recebido', valor: 'venda concluída' },
      { hora: '14:09:30', autor: 'Admin', acao: 'Operador convidado', valor: 'perfil: Operador' },
    ],
  },
} as const;

export const conteudoChamadaFinal = {
  sobretitulo: promessas.codigoOuReserva,
  titulo: 'Crie a conta e verifique o primeiro número.',
  texto: `Recarregue a partir de ${minimo} por Pix, escolha o nível e acompanhe o SMS na tela.`,
  garantias: [
    'Saldo sem validade',
    // REVISAR ANTES DE PUBLICAR: P10 — ativação na WABA depende da permissão whatsapp_business_messaging no App Review da Meta (DP-12)
    'Ativação opcional na WABA',
    'Só WhatsApp, só números do Brasil',
  ],
  observacao: conteudoGlobal.avisoPreco,
  empresa: `O ${marca.produto} é da ${marca.empresa}.`,
  duvida: 'Dúvida antes de recarregar?',
} as const;
