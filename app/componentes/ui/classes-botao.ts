// Classes inteiras em mapa (o Tailwind lê o código como texto; nada de concatenar nomes).
// Microinteração (spec 002, RF21): sobe 1 px ao passar o ponteiro, desce ao pressionar.
export const classesBotao = {
  base: 'group/botao inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-padrao border font-semibold tracking-[-0.005em] transition-[translate,background-color,border-color,box-shadow,color] duration-200 ease-saida motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:duration-75',
  variante: {
    // Tinta preta: a ação principal em qualquer chão, inclusive sobre o plástico laranja.
    destaque:
      'border-texto bg-texto text-branco shadow-cartao hover:border-destaque-forte hover:bg-destaque-forte',
    primario:
      'border-texto bg-texto text-branco shadow-cartao hover:border-destaque-forte hover:bg-destaque-forte',
    secundario: 'border-texto bg-transparent text-texto hover:bg-texto hover:text-branco',
    fantasma:
      'border-transparent bg-transparent text-texto-2 hover:bg-superficie-3 hover:text-texto',
    claro: 'border-branco bg-branco text-texto shadow-elevada hover:bg-fundo',
    contornoClaro:
      'border-branco/45 bg-transparent text-branco hover:border-branco hover:bg-branco/10',
  },
  tamanho: {
    md: 'h-(--altura-botao) px-3.5 text-sm',
    lg: 'h-(--altura-botao-lg) px-5 text-[15px]',
    xl: 'h-13 px-6 text-base',
  },
} as const;

/** Seta que avança quando o botão recebe o ponteiro. */
export const classeSetaBotao =
  'size-4 transition-transform duration-200 ease-saida motion-safe:group-hover/botao:translate-x-0.5';

export type VarianteBotao = keyof typeof classesBotao.variante;
export type TamanhoBotao = keyof typeof classesBotao.tamanho;

export function montarClassesBotao(
  variante: VarianteBotao,
  tamanho: TamanhoBotao,
  extra?: string,
): string {
  return [classesBotao.base, classesBotao.variante[variante], classesBotao.tamanho[tamanho], extra]
    .filter(Boolean)
    .join(' ');
}
