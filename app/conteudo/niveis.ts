import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { conteudoGlobal } from './global';
import { promessas } from './promessas';
import type { IdNivel, SeoPagina } from './tipos';
import { janelaMinutos, precoNiveisCentavos, tentativasPorNivel } from './valores';

// Estratégias de roteamento do PRD (RF-ROT-03 a 05, ADR-008 do produto). Preço (DP-01) e
// tentativas (DP-02) vêm de valores.ts, onde estão marcados para revisão (spec 002, ADR-002).
export type { IdNivel } from './tipos';

export interface Nivel {
  id: IdNivel;
  nome: string;
  preco: string;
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
    preco: formatarDinheiro(precoNiveisCentavos.bronze),
    frase: 'O menor preço por número.',
    resumo: 'Fornecedor disponível mais barato, uma tentativa.',
    paraQuem: 'Volume, testes e contas que você pode refazer.',
    itens: ['Fornecedor disponível mais barato', tentativas('bronze')],
  },
  {
    id: 'silver',
    nome: 'Silver',
    preco: formatarDinheiro(precoNiveisCentavos.silver),
    frase: 'Preço baixo, com segunda chance.',
    resumo: 'Se o fornecedor falhar, o sistema troca sozinho.',
    paraQuem: 'O dia a dia de quem verifica números toda semana.',
    itens: [
      'Fornecedor disponível mais barato',
      `${tentativas('silver')}, com troca automática de fornecedor`,
    ],
  },
  {
    id: 'gold',
    nome: 'Gold',
    preco: formatarDinheiro(precoNiveisCentavos.gold),
    frase: 'Mais tentativas, pelo fornecedor que mais entrega.',
    resumo: 'Roteado pela maior taxa de entrega medida.',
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
  sobretitulo: 'Níveis e preços',
  titulo: 'Três jeitos de buscar o mesmo código.',
  subtitulo:
    'O nível muda como o fornecedor é escolhido e quantas vezes o sistema tenta. A regra de cobrança é a mesma nos três: sem código na janela, a reserva volta.',
  rotuloPreco: 'por número',
  aviso: `Preços de lançamento. ${conteudoGlobal.avisoPreco}`,
  linkComparar: { rotulo: 'Comparar os níveis em detalhe', caminho: '/niveis' },
} as const;

export const conteudoNiveis = {
  seo: {
    titulo: 'Níveis e preços: Bronze, Silver e Gold',
    descricao:
      'Compare Bronze, Silver e Gold: preço por número, como o fornecedor é escolhido, tentativas com troca automática e reserva devolvida sem código.',
    caminho: '/niveis',
  } satisfies SeoPagina,
  cabecalho: {
    sobretitulo: 'Níveis e preços',
    titulo: 'Três níveis.',
    destaque: 'Uma regra: sem código, sem cobrança.',
    introducao:
      'Bronze, Silver e Gold mudam como o fornecedor do número é escolhido e quantas vezes o sistema tenta. Em todos, o código aparece na tela assim que chega e, se ele não chegar dentro da janela, a reserva volta.',
  },
  tabela: {
    titulo: 'Lado a lado',
    subtitulo: 'Tudo o que muda entre os níveis, e o que não muda.',
    legenda: 'Comparação dos níveis Bronze, Silver e Gold',
    rotuloCriterio: 'Critério',
    sim: 'Sim',
    nao: 'Não',
    linhas: [
      {
        criterio: 'Preço por número',
        valores: {
          bronze: formatarDinheiro(precoNiveisCentavos.bronze),
          silver: formatarDinheiro(precoNiveisCentavos.silver),
          gold: formatarDinheiro(precoNiveisCentavos.gold),
        },
      },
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
      { criterio: 'Ativação opcional na WABA', valores: todos(true) },
    ] satisfies readonly LinhaComparacao[],
  },
  escolha: {
    sobretitulo: 'Qual escolher',
    titulo: 'Escolha pelo custo de um código que não chega.',
    cenarios: [
      {
        nivel: 'Bronze',
        situacao: 'Se um número a mais ou a menos não muda o seu dia.',
        texto:
          'Testes, contas de apoio e volume. Você paga o menor preço e aceita uma tentativa só.',
      },
      {
        nivel: 'Silver',
        situacao: 'Se você verifica números toda semana.',
        texto:
          'O preço continua baixo e, se o primeiro fornecedor falhar, o sistema tenta outro sem você fazer nada.',
      },
      {
        nivel: 'Gold',
        situacao: 'Se refazer a verificação custa caro.',
        texto:
          'Número de cliente, BM em verificação, campanha marcada. O pedido vai para o fornecedor com a maior taxa de entrega medida e tem mais tentativas.',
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
      'Número de WhatsApp do Brasil, só para o código de verificação.',
      'Preço exibido antes de confirmar. O valor fica reservado, não cobrado.',
      `${promessas.semCodigoSemCobranca}: sem código na janela, a reserva volta inteira.`,
      'Novo SMS no mesmo número enquanto a janela estiver aberta e o fornecedor permitir.',
      'Linha do tempo do pedido, com o horário de cada etapa.',
    ],
  },
} as const;
