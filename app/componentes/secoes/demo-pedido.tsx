import { Pause, Play } from 'lucide-react';
import { useRef } from 'react';
import { ChipSim } from '~/componentes/ui/chip-sim';
import type { conteudoInicio } from '~/conteudo/inicio';
import {
  ETAPAS_DEMO,
  formatarRelogio,
  janelaRestante,
  useCicloDemo,
} from '~/movimento/use-ciclo-demo';

type Propriedades = typeof conteudoInicio.demo;

// Classes inteiras por estado (ADR-019: sem atributo style).
const camada = {
  visivel: 'opacity-100 translate-y-0',
  oculta: 'pointer-events-none opacity-0 translate-y-1.5',
} as const;
const transicao = 'transition-[opacity,translate] duration-500 ease-saida';
const metalNivel = { bronze: 'bronze', silver: 'prata', gold: 'ouro' } as const;

type EstadoTrilha = 'pendente' | 'ativo' | 'feito';
const classesPonto: Readonly<Record<EstadoTrilha, string>> = {
  pendente: 'border-texto/35 bg-transparent',
  ativo: 'border-texto bg-transparent motion-safe:animate-pulsar',
  feito: 'border-texto bg-texto',
};
const classesTextoTrilha: Readonly<Record<EstadoTrilha, string>> = {
  pendente: 'text-tinta-plastico',
  ativo: 'text-texto',
  feito: 'text-texto',
};

/**
 * Demonstração do pedido impressa no cartão (spec 002, ADR-016): o nível é escolhido, o chip
 * recebe o número, a janela corre na raspadinha e a prata se limpa para mostrar o código.
 * Ilustrativa: número e código fictícios. A figura é descrita por texto; as partes animadas
 * ficam fora da árvore de acessibilidade. Pausa por botão, fora da tela e com a aba oculta.
 */
export function DemoPedido(conteudo: Propriedades) {
  const referencia = useRef<HTMLDivElement>(null);
  const { estado, etapa, pausado, estatico, alternarPausa } = useCicloDemo(referencia);
  const indice = estado.indice;
  const temNumero = indice >= 1;
  const temCodigo = indice >= 3;
  const concluido = etapa === 'concluido';
  const relogio = formatarRelogio(janelaRestante(estado, conteudo.janelaSegundos));

  // A estrutura do dinheiro à mostra: reserva, código e cobrança, cada um com o seu estado.
  const trilha: readonly { texto: string; estado: EstadoTrilha }[] = [
    { texto: conteudo.reservado, estado: temNumero ? 'feito' : 'pendente' },
    {
      texto: conteudo.notificacao.titulo,
      estado: temCodigo ? 'feito' : etapa === 'aguardando' ? 'ativo' : 'pendente',
    },
    { texto: conteudo.cobrado, estado: concluido ? 'feito' : temCodigo ? 'ativo' : 'pendente' },
  ];

  return (
    <figure className="relative mx-auto w-full max-w-[32rem] lg:mr-0">
      <div ref={referencia} role="img" aria-label={conteudo.rotulo} data-etapa={etapa}>
        <div aria-hidden="true">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-bold">{conteudo.titulo}</p>
            <p className="dado text-[11px] text-tinta-plastico">
              {String(indice + 1)}/{String(ETAPAS_DEMO.length)} · {conteudo.etapas[indice]}
            </p>
          </div>

          {/* Níveis: o metal do chip marca cada um */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            {conteudo.niveis.map((nivel) => {
              const escolhido = nivel.id === 'gold';
              return (
                <div
                  key={nivel.id}
                  className={`flex items-center gap-2.5 rounded-padrao border-2 px-2.5 py-2 transition-colors duration-500 ${
                    escolhido ? 'border-texto bg-texto text-branco' : 'border-texto/20 text-texto'
                  }`}
                >
                  <ChipSim metal={metalNivel[nivel.id]} className="hidden w-6 shrink-0 sm:block" />
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[13px] font-bold">{nivel.nome}</span>
                    <span
                      className={`dado block text-[11px] ${escolhido ? 'text-borda' : 'text-tinta-plastico'}`}
                    >
                      {nivel.preco}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          {/* Recorte do chip: a linha de corte do plástico, com o chip e o número */}
          <div className="relative mt-4 px-5 py-5">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              <path
                d="M1 1H90L99 14V99H1Z"
                fill="none"
                className="stroke-tinta-plastico/45"
                strokeWidth="1.5"
                strokeDasharray="5 4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:gap-5">
              <ChipSim
                className={`w-14 transition-[translate,rotate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:w-24 ${temNumero ? 'translate-y-0 rotate-0 scale-100' : '-translate-y-3 -rotate-6 scale-95'}`}
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-tinta-plastico">{conteudo.rotuloNumero}</p>
                <p
                  className={`dado mt-1 text-lg font-bold whitespace-nowrap sm:tracking-wide transition-[clip-path] duration-1000 ease-saida sm:text-2xl ${temNumero ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_100%_0_0)]'}`}
                >
                  {conteudo.numero}
                </p>
                <div className="relative mt-2 h-5 text-[13px] font-medium">
                  <p
                    className={`absolute inset-0 truncate ${transicao} ${etapa === 'nivel' ? camada.visivel : camada.oculta}`}
                  >
                    {conteudo.comprar}
                  </p>
                  <p
                    className={`absolute inset-0 truncate ${transicao} ${etapa === 'numero' ? camada.visivel : camada.oculta}`}
                  >
                    {conteudo.roteando}
                  </p>
                  <p
                    className={`absolute inset-0 truncate ${transicao} ${etapa === 'aguardando' ? camada.visivel : camada.oculta}`}
                  >
                    {conteudo.tentativa}
                  </p>
                  <p
                    className={`absolute inset-0 truncate ${transicao} ${temCodigo ? camada.visivel : camada.oculta}`}
                  >
                    {concluido ? conteudo.concluido : conteudo.recebidoEm}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Raspadinha: a prata guarda a janela e se limpa quando o código chega */}
          <p className="mt-5 text-xs font-semibold text-tinta-plastico">{conteudo.rotuloCodigo}</p>
          <div className="relative mt-2 h-20 overflow-hidden rounded-cartao bg-superficie">
            <p className="dado flex h-full items-center justify-center gap-3 text-4xl font-bold sm:gap-4">
              {conteudo.codigo.map((digito, posicao) => (
                // O código é fixo; a posição identifica o dígito.
                <span key={posicao}>{digito}</span>
              ))}
            </p>
            <div
              className={`absolute inset-0 flex items-center justify-between bg-raspadinha px-5 transition-[clip-path] duration-700 ease-saida ${temCodigo ? '[clip-path:inset(0_0_0_100%)]' : '[clip-path:inset(0_0_0_0)]'}`}
            >
              <span className="text-sm font-bold text-texto">
                {etapa === 'aguardando' ? conteudo.aguardando : conteudo.rotuloJanela}
              </span>
              <span className="dado text-2xl font-bold text-texto">{relogio}</span>
            </div>
          </div>

          {/* Trilha do dinheiro */}
          <ol className="mt-5 grid grid-cols-3 gap-3 border-t border-texto/20 pt-4">
            {trilha.map((passo) => (
              <li key={passo.texto} className="flex items-start gap-2">
                <span
                  className={`mt-1 size-2.5 shrink-0 rounded-full border-2 transition-colors duration-500 ${classesPonto[passo.estado]}`}
                />
                <span
                  className={`text-xs leading-snug font-semibold transition-colors duration-500 ${classesTextoTrilha[passo.estado]}`}
                >
                  {passo.texto}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <figcaption className="mt-5 flex items-center justify-between gap-3 text-xs text-tinta-plastico">
        <span>{conteudo.legenda}</span>
        {estatico ? null : (
          <button
            type="button"
            onClick={alternarPausa}
            className="inline-flex items-center gap-1.5 rounded-full border border-texto/30 px-2.5 py-1 font-semibold text-texto transition-colors hover:border-texto hover:bg-texto hover:text-branco"
          >
            {pausado ? (
              <Play aria-hidden="true" className="size-3" />
            ) : (
              <Pause aria-hidden="true" className="size-3" />
            )}
            {pausado ? conteudo.retomar : conteudo.pausar}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
