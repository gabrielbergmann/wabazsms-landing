import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { metaAprovada } from './estado-meta';
import { marca } from './marca';
import type { IdOpcaoDdd, SeoPagina } from './tipos';
import {
  bonusBoasVindas,
  faixasBonusDeposito,
  indicacao,
  janelaMinutos,
  precoDddCentavos,
  quantidadeExemplo,
  recargaPix,
} from './valores';

// Oferta por DDD (ajuste1.md, 16/12/2026): DDD aleatório ou DDD fixo, sem expor como o número é
// obtido. Preços, bônus e indicação vêm de valores.ts, onde estão marcados para revisão.

const reais = formatarDinheiro;
const precoAleatorio = reais(precoDddCentavos.aleatorio);
const precoFixo = reais(precoDddCentavos.fixo);
const minimoRecarga = reais(recargaPix.minimoCentavos);
const valorBoasVindas = reais(bonusBoasVindas.valorCentavos);

/** Bônus em centavos para um depósito, pela faixa em que ele cai. */
export function bonusDoDeposito(depositoCentavos: number): number {
  const faixa = [...faixasBonusDeposito]
    .reverse()
    .find((item) => depositoCentavos >= item.minimoCentavos);
  return Math.round((depositoCentavos * (faixa?.percentual ?? 0)) / 100);
}

/** Preço real de um número quando o saldo inclui o bônus da faixa (arredondado ao centavo). */
export function precoComBonus(precoCentavos: number, percentual: number): number {
  return Math.round((precoCentavos * 100) / (100 + percentual));
}

export interface OpcaoDdd {
  id: IdOpcaoDdd;
  nome: string;
  preco: string;
  unidade: string;
  frase: string;
  resumo: string;
  paraQuem: string;
  itens: readonly string[];
  selo?: string;
}

export const dadosOpcoesDdd: readonly OpcaoDdd[] = [
  {
    id: 'aleatorio',
    nome: 'DDD aleatório',
    preco: precoAleatorio,
    unidade: 'por número',
    frase: 'O primeiro número brasileiro disponível.',
    resumo: 'O menor preço, para quem não depende do DDD.',
    paraQuem: 'Para volume, testes e contas em que o DDD não importa.',
    selo: 'Menor preço',
    itens: [
      'Número brasileiro, de qualquer DDD',
      `Sem código em ${String(janelaMinutos)} min, a reserva volta inteira`,
      'Código na tela assim que chega',
    ],
  },
  {
    id: 'fixo',
    nome: 'DDD fixo',
    preco: precoFixo,
    unidade: 'por número',
    frase: 'Você escolhe o DDD do número.',
    // REVISAR ANTES DE PUBLICAR: P39 — DDD fixo: qualquer DDD do Brasil, sujeito a haver número; sem número no DDD, o pedido não é cobrado; o app ainda não deixa escolher o DDD
    resumo: 'Qualquer DDD do Brasil, quando houver número disponível.',
    paraQuem: 'Para quando o número precisa ser da cidade do cliente ou da operação.',
    itens: [
      'Você escolhe o DDD antes de confirmar',
      'Sem número no DDD escolhido, você não paga',
      `Sem código em ${String(janelaMinutos)} min, a reserva volta inteira`,
    ],
  },
];

/** Linha de condições que acompanha os preços em todas as páginas. */
export const condicoesPreco = `Recarga mínima de ${minimoRecarga} por Pix · saldo sem validade · você só é cobrado quando o código chega.`;

export const conteudoSecaoPrecos = {
  sobretitulo: 'Preços',
  // REVISAR ANTES DE PUBLICAR: P08 — "pague só quando o código chegar": regra de cobrança do RF-PED-05; revisar a redação com o jurídico
  titulo: 'Escolha o DDD. Pague só quando o código chegar.',
  subtitulo: `${precoAleatorio} por número com DDD aleatório ou ${precoFixo} com o DDD que você quiser. O valor fica reservado no pedido e volta para a carteira se o código não chegar.`,
  aviso: condicoesPreco,
  // REVISAR ANTES DE PUBLICAR: P37 — bônus de boas-vindas de R$ 10 no primeiro depósito, válido por 7 dias
  boasVindas: `Ganhe ${valorBoasVindas} de bônus no primeiro depósito.`,
  linkPrecos: { rotulo: 'Ver preços, bônus e indicação', caminho: '/precos' },
} as const;

const exemploAleatorio = precoDddCentavos.aleatorio * quantidadeExemplo;
const exemploFixo = precoDddCentavos.fixo * quantidadeExemplo;

export const conteudoPrecos = {
  seo: {
    titulo: 'Preços: número virtual para WhatsApp por DDD',
    descricao: `${precoAleatorio} por número com DDD aleatório e ${precoFixo} com DDD fixo. Bônus por depósito, ${valorBoasVindas} no primeiro Pix e cobrança só com o código.`,
    caminho: '/precos',
    trilha: 'Preços',
    imagem: '/og-precos.png',
  } satisfies SeoPagina,
  cabecalho: {
    sobretitulo: 'Preços',
    titulo: 'Preço do número virtual para WhatsApp.',
    destaque: 'Você só é cobrado quando o código chega.',
    introducao: `Escolha entre DDD aleatório e DDD fixo, recarregue a partir de ${minimoRecarga} e ganhe bônus em cada depósito. O valor aparece antes de você confirmar o pedido.`,
  },
  exemplo: {
    titulo: `Exemplo: ${String(quantidadeExemplo)} números`,
    linhas: [
      {
        rotulo: `${String(quantidadeExemplo)} × DDD aleatório`,
        valor: reais(exemploAleatorio),
      },
      { rotulo: `${String(quantidadeExemplo)} × DDD fixo`, valor: reais(exemploFixo) },
    ],
    // REVISAR ANTES DE PUBLICAR: P36 — exemplo calculado com a faixa de bônus por depósito
    nota: `Depositando ${reais(exemploAleatorio)} de uma vez, você ganha ${reais(bonusDoDeposito(exemploAleatorio))} de bônus: o suficiente para mais um número com DDD aleatório.`,
  },
  bonus: {
    sobretitulo: 'Bônus por depósito',
    titulo: 'Quanto maior o Pix, mais saldo entra.',
    subtitulo:
      'O bônus entra na carteira junto com o depósito. O preço do número não muda: o que muda é quantos números o seu saldo compra.',
    legenda: 'Bônus por faixa de depósito e preço real de cada número com o bônus',
    colunas: {
      deposito: 'Depósito por Pix',
      bonus: 'Bônus',
      aleatorio: 'Preço real · DDD aleatório',
      fixo: 'Preço real · DDD fixo',
    },
    semBonus: 'Sem bônus',
    faixas: faixasBonusDeposito.map((faixa, posicao) => {
      const proxima = faixasBonusDeposito[posicao + 1];
      const deposito =
        proxima === undefined
          ? `${reais(faixa.minimoCentavos)} ou mais`
          : `${reais(faixa.minimoCentavos)} a ${reais(proxima.minimoCentavos - 1)}`;
      return {
        deposito,
        percentual: faixa.percentual,
        bonus: faixa.percentual === 0 ? null : `+${String(faixa.percentual)}%`,
        exemplo:
          faixa.percentual === 0
            ? null
            : `${reais(faixa.minimoCentavos)} viram ${reais(faixa.minimoCentavos + bonusDoDeposito(faixa.minimoCentavos))}`,
        aleatorio: reais(precoComBonus(precoDddCentavos.aleatorio, faixa.percentual)),
        fixo: reais(precoComBonus(precoDddCentavos.fixo, faixa.percentual)),
      };
    }),
    boasVindas: {
      // REVISAR ANTES DE PUBLICAR: P37 — bônus de boas-vindas: R$ 10 no primeiro depósito a partir de R$ 20, válido por 7 dias, não acumula com a faixa
      titulo: `Primeiro depósito: ${valorBoasVindas} de bônus.`,
      texto: `Toda conta nova ganha ${valorBoasVindas} no primeiro Pix a partir de ${minimoRecarga}. Use em até ${String(bonusBoasVindas.validadeDias)} dias. Não soma com o bônus da faixa: vale o maior.`,
    },
    regras: [
      'O bônus é crédito na carteira, só para comprar números.',
      'Bônus não é devolvido em dinheiro, como o saldo.',
      `Cada Pix vale pela sua faixa, até ${reais(recargaPix.maximoCentavos)} por depósito.`,
    ],
  },
  indicacao: {
    sobretitulo: 'Indique e ganhe',
    titulo: `Indique o ${marca.produto} e ganhe ${String(indicacao.percentual)}% de cada depósito.`,
    // REVISAR ANTES DE PUBLICAR: P38 — indicação: 10% de cada depósito do indicado por 90 dias, crédito sem saque e sem teto, regras contra autoindicação
    subtitulo: `Quem cria a conta pelo seu link ganha ${valorBoasVindas} no primeiro depósito. Você ganha ${String(indicacao.percentual)}% de cada Pix que essa pessoa fizer nos primeiros ${String(indicacao.prazoDias)} dias, em crédito na carteira.`,
    passos: [
      { titulo: 'Copie o seu link', texto: 'O link de indicação fica no painel da sua conta.' },
      {
        titulo: 'Compartilhe',
        texto: `Quem entra pelo link ganha ${valorBoasVindas} de bônus no primeiro Pix a partir de ${minimoRecarga}.`,
      },
      {
        titulo: 'Ganhe em cada depósito',
        texto: `${String(indicacao.percentual)}% de cada Pix pago pela pessoa indicada, por ${String(indicacao.prazoDias)} dias, sem teto.`,
      },
    ],
    exemplo: `Exemplo: a pessoa indicada deposita ${reais(50000)} no mês. Você recebe ${reais(5000)} de crédito.`,
    tituloRegras: 'Regras da indicação',
    regras: [
      `O crédito é liberado quando o Pix da pessoa indicada é confirmado, a partir do primeiro depósito de ${minimoRecarga}.`,
      `Valem os depósitos feitos nos ${String(indicacao.prazoDias)} dias seguintes ao cadastro da pessoa indicada. Sem limite de indicações nem de crédito.`,
      'O crédito fica na carteira e serve só para comprar números. Não pode ser sacado, transferido nem devolvido em dinheiro.',
      'Conta só o dinheiro pago por Pix: bônus, crédito de indicação e reservas devolvidas não geram crédito.',
      'Não vale indicar a si mesmo: contas com o mesmo CPF ou CNPJ, a mesma chave Pix ou da mesma pessoa não geram crédito, e o crédito gerado assim é estornado.',
      'Mudanças nas regras valem só para indicações novas.',
    ],
    mensagem: {
      rotulo: 'Mensagem pronta para o WhatsApp',
      legenda: 'O link de cada conta aparece no painel. Exemplo ilustrativo.',
      texto: `Tô usando o ${marca.produto} para comprar número virtual brasileiro para o WhatsApp. Recarrega por Pix, o código aparece na tela e, se não chegar em ${String(janelaMinutos)} minutos, a reserva volta. Criando a conta pelo meu link, você ganha ${valorBoasVindas} no primeiro depósito:`,
      link: 'sms.gowabaz.com/i/seu-codigo',
    },
  },
  escolha: {
    sobretitulo: 'Qual escolher',
    titulo: 'O DDD importa para essa conta?',
    cenarios: [
      {
        opcao: 'DDD aleatório',
        situacao: 'Se qualquer número brasileiro serve.',
        texto: `Volume, testes e contas de apoio pelo menor preço: ${precoAleatorio} por número.`,
      },
      {
        opcao: 'DDD fixo',
        situacao: 'Se o número precisa ser de uma cidade.',
        texto: `Conta de cliente, operação regional ou um DDD que você já usa: ${precoFixo} por número.`,
      },
    ],
  },
  perguntas: {
    sobretitulo: 'Dúvidas sobre preço',
    titulo: 'O que todo mundo pergunta antes de recarregar.',
    verTodas: 'Ver todas as perguntas',
  },
  emTodos: {
    titulo: 'Nas duas opções',
    itens: [
      // REVISAR ANTES DE PUBLICAR: P29 — número virtual brasileiro, não é chip nem linha de celular; pode falhar na verificação
      'Número virtual brasileiro, só para receber o código de verificação do WhatsApp.',
      // REVISAR ANTES DE PUBLICAR: P15 — valor reservado e devolvido sem código na janela (RF-PED-05)
      'Valor exibido antes de confirmar. O valor fica reservado, não cobrado.',
      `Sem código em ${String(janelaMinutos)} minutos, a reserva volta inteira.`,
      // REVISAR ANTES DE PUBLICAR: P21 — ativação opcional na WABA: em rascunho; "em breve" na versão (a)
      metaAprovada
        ? 'Ativação opcional na WABA, para quem conecta a BM.'
        : 'Em breve: ativação opcional na WABA, para quem conecta a BM.',
      'Linha do tempo do pedido, com o horário de cada etapa.',
    ],
  },
} as const;

/** Crédito de indicação na simulação: pessoas × depósito mensal × percentual × meses do prazo. */
export function creditoSimulado(pessoas: number, depositoMensalCentavos: number): number {
  const meses = indicacao.prazoDias / 30;
  return Math.round((pessoas * depositoMensalCentavos * indicacao.percentual * meses) / 100);
}

// Bloco de indicação da Início: chamada visual com simulador; as regras completas ficam em /precos.
export const conteudoIndicacaoInicio = {
  sobretitulo: 'Indique e ganhe',
  // REVISAR ANTES DE PUBLICAR: P38 — indicação: 10% de cada depósito do indicado por 90 dias, crédito sem saque e sem teto
  titulo: `Indique quem opera BM. Ganhe ${String(indicacao.percentual)}% de cada depósito.`,
  subtitulo: `Quem entra pelo seu link ganha ${valorBoasVindas} no primeiro Pix. Você ganha ${String(indicacao.percentual)}% de tudo o que essa pessoa depositar nos primeiros ${String(indicacao.prazoDias)} dias, sem teto, em crédito para comprar números.`,
  passos: [
    { icone: 'link', titulo: 'Copie o seu link', texto: 'Ele fica no painel da conta.' },
    {
      icone: 'presente',
      titulo: `A pessoa ganha ${valorBoasVindas}`,
      texto: `No primeiro Pix a partir de ${minimoRecarga}.`,
    },
    {
      icone: 'carteira',
      titulo: `Você ganha ${String(indicacao.percentual)}%`,
      texto: `De cada depósito dela, por ${String(indicacao.prazoDias)} dias.`,
    },
  ],
  simulador: {
    titulo: 'Simule o seu crédito',
    rotuloPessoas: 'Pessoas que você indica',
    rotuloDeposito: 'Depósito de cada uma por mês',
    pessoas: { minimo: 1, maximo: 30, passo: 1, inicial: 10 },
    depositoCentavos: { minimo: 2000, maximo: 200000, passo: 1000, inicial: 50000 },
    precoNumeroCentavos: precoDddCentavos.aleatorio,
    aviso:
      'Simulação. O crédito fica na carteira, serve só para comprar números e não pode ser sacado.',
  },
  conversa: {
    chamada: 'A mensagem já vem pronta.',
    apoio:
      'Copie e mande nos grupos e para os colegas que compram número. O link leva direto para o cadastro, com o bônus de boas-vindas.',
    rotulo: 'Mensagem pronta para mandar no WhatsApp',
    contato: 'Grupo dos operadores',
    hora: '10:42',
    texto: conteudoPrecos.indicacao.mensagem.texto,
    link: conteudoPrecos.indicacao.mensagem.link,
    legenda: 'Exemplo ilustrativo. O link de cada conta aparece no painel.',
  },
  linkRegras: { rotulo: 'Ver as regras da indicação', caminho: '/precos#indicacao' },
} as const;
