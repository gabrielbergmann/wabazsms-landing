import { metaAprovada } from './estado-meta';
import type { IdNivel, SeoPagina } from './tipos';
import { janelaMinutos, tentativasPorNivel } from './valores';

// Estratégias de roteamento do PRD (RF-ROT-03 a 05, ADR-008 do produto). Copy V2.1: sem preço em
// reais por nível (o valor vem do painel do Super Admin e aparece no app antes da compra).
// Tentativas (DP-02) vêm de valores.ts, onde estão marcadas para revisão.
export type { IdNivel } from './tipos';

export interface Nivel {
  id: IdNivel;
  nome: string;
  frase: string;
  resumo: string;
  paraQuem: string;
  itens: readonly string[];
  selo?: string;
}

const tentativas = (id: IdNivel) => {
  const total = tentativasPorNivel[id];
  return total === 1 ? '1 tentativa, sem troca' : `Até ${String(total)} tentativas`;
};

export const dadosNiveis: readonly Nivel[] = [
  {
    id: 'bronze',
    nome: 'Bronze',
    frase: 'Fornecedor mais barato, uma tentativa.',
    resumo: 'Sem troca: se falhar, a reserva volta e você pede de novo.',
    paraQuem: 'Testes, volume e contas que você pode refazer.',
    itens: ['Fornecedor disponível mais barato', tentativas('bronze')],
  },
  {
    id: 'silver',
    nome: 'Silver',
    frase: 'Mais barato, com segunda chance.',
    resumo: 'Se o fornecedor falhar, o sistema troca.',
    paraQuem: 'Quem verifica números toda semana.',
    itens: [
      'Fornecedor disponível mais barato',
      `${tentativas('silver')}, com troca automática de fornecedor`,
    ],
  },
  {
    id: 'gold',
    nome: 'Gold',
    frase: 'Mais tentativas, pelo fornecedor que mais entrega.',
    // REVISAR ANTES DE PUBLICAR: P17 — "maior taxa de entrega medida" exige medição publicável; sem o dado, cortar a frase (aparece também na tabela, nos cenários e nas perguntas)
    resumo: 'Roteado pela maior taxa de entrega medida pelo WabazSMS.',
    paraQuem: 'Quando refazer a verificação custa caro: conta de cliente, BM em verificação.',
    selo: 'Prioriza a entrega',
    itens: [
      'Fornecedor com a maior taxa de entrega medida',
      'Opção premium do fornecedor, quando houver',
      `${tentativas('gold')}, com troca automática`,
    ],
  },
];

export type CelulaComparacao = boolean | string;

export interface LinhaComparacao {
  criterio: string;
  valores: Readonly<Record<IdNivel, CelulaComparacao>>;
}

const todos = (valor: CelulaComparacao) => ({ bronze: valor, silver: valor, gold: valor });

export const conteudoSecaoNiveis = {
  sobretitulo: 'Níveis',
  titulo: 'Três jeitos de escolher o fornecedor do número.',
  subtitulo:
    'Bronze busca o mais barato. Silver troca de fornecedor se o primeiro falhar. Gold vai para o fornecedor que mais entrega. Em todos, sem código na janela, a reserva volta.',
  // REVISAR ANTES DE PUBLICAR: P16 — a escolha do fornecedor pelo nível depende do roteamento entre fornecedores; pronto, mas os pedidos ainda estão em rascunho
  aviso: 'O valor de cada nível aparece no app antes de você confirmar o pedido.',
  linkComparar: { rotulo: 'Comparar os níveis', caminho: '/niveis' },
} as const;

export const conteudoNiveis = {
  seo: {
    titulo: 'Níveis Bronze, Silver e Gold: como escolher',
    descricao:
      'Compare Bronze, Silver e Gold: como o fornecedor é escolhido, quantas tentativas e troca automática. Sem código na janela, a reserva volta.',
    caminho: '/niveis',
  } satisfies SeoPagina,
  cabecalho: {
    sobretitulo: 'Níveis',
    titulo: 'Três níveis.',
    destaque: 'Uma regra: sem código na janela, a reserva volta.',
    introducao:
      'Bronze, Silver e Gold mudam como o fornecedor é escolhido e quantas vezes o sistema tenta. Em todos, o código aparece na tela assim que chega e o valor só vira cobrança com o código.',
  },
  tabela: {
    titulo: 'Lado a lado',
    subtitulo: 'Tudo o que muda entre os níveis, e o que não muda.',
    legenda: 'Comparação dos níveis Bronze, Silver e Gold',
    rotuloCriterio: 'Critério',
    sim: 'Sim',
    nao: 'Não',
    linhas: [
      { criterio: 'Valor', valores: todos('Aparece no app antes da compra') },
      {
        criterio: 'Como o fornecedor é escolhido',
        valores: {
          bronze: 'Disponível mais barato',
          silver: 'Disponível mais barato',
          gold: 'Maior taxa de entrega medida',
        },
      },
      {
        criterio: 'Tentativas dentro da janela',
        valores: {
          bronze: String(tentativasPorNivel.bronze),
          silver: `Até ${String(tentativasPorNivel.silver)}`,
          gold: `Até ${String(tentativasPorNivel.gold)}`,
        },
      },
      {
        criterio: 'Troca automática de fornecedor',
        valores: { bronze: false, silver: true, gold: true },
      },
      {
        criterio: 'Opção premium do fornecedor, quando houver',
        valores: { bronze: false, silver: false, gold: true },
      },
      { criterio: `Janela do pedido`, valores: todos(`${String(janelaMinutos)} min`) },
      { criterio: 'Código na tela em tempo real', valores: todos(true) },
      { criterio: 'Reserva devolvida sem código', valores: todos(true) },
      // REVISAR ANTES DE PUBLICAR: P21 — ativação opcional na WABA: em rascunho; "em breve" na versão (a)
      { criterio: 'Ativação opcional na WABA', valores: todos(metaAprovada ? true : 'Em breve') },
    ] satisfies readonly LinhaComparacao[],
  },
  escolha: {
    sobretitulo: 'Qual escolher',
    titulo: 'Escolha pelo custo de um código que não chega.',
    cenarios: [
      {
        nivel: 'Bronze',
        situacao: 'Se um número a mais ou a menos não muda o seu dia.',
        texto: 'Testes, contas de apoio e volume, com uma tentativa só.',
      },
      {
        nivel: 'Silver',
        situacao: 'Se você verifica números toda semana.',
        texto: 'O primeiro fornecedor falhou? O sistema tenta outro sem você fazer nada.',
      },
      {
        nivel: 'Gold',
        situacao: 'Se refazer a verificação custa caro.',
        texto:
          'Número de cliente, BM em verificação, campanha marcada: mais tentativas, pelo fornecedor que mais entrega.',
      },
    ],
  },
  perguntas: {
    sobretitulo: 'Dúvidas sobre os níveis',
    titulo: 'O que todo mundo pergunta antes de escolher.',
    verTodas: 'Ver todas as perguntas',
  },
  emTodos: {
    titulo: 'Em qualquer nível',
    itens: [
      // REVISAR ANTES DE PUBLICAR: P29 — número virtual brasileiro, não é chip nem linha de celular; pode falhar na verificação
      'Número virtual brasileiro, só para receber o código de verificação do WhatsApp.',
      // REVISAR ANTES DE PUBLICAR: P15 — valor reservado e devolvido sem código na janela (RF-PED-05)
      'Valor exibido antes de confirmar. O valor fica reservado, não cobrado.',
      'Sem código na janela, a reserva volta inteira.',
      'Novo SMS no mesmo número enquanto a janela estiver aberta e o fornecedor permitir.',
      'Linha do tempo do pedido, com o horário de cada etapa.',
    ],
  },
} as const;
