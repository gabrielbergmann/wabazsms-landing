import { Check, Copy, LoaderCircle, Pause, Play } from 'lucide-react';
import { useRef } from 'react';
import { MolduraJanela } from '~/componentes/ui/moldura-janela';
import type { conteudoInicio } from '~/conteudo/inicio';
import { formatarRelogio, janelaRestante, useCicloDemo } from '~/movimento/use-ciclo-demo';

type Propriedades = typeof conteudoInicio.demo;

const transicao = 'transition-[opacity,translate] duration-500 ease-saida';
const visivel = 'opacity-100 translate-y-0';
const oculto = 'pointer-events-none opacity-0 translate-y-1';

/** Botão "Copiar" desenhado como o do app (a figura inteira é decorativa). */
function CopiarFalso({ rotulo }: { rotulo: string }) {
  return (
    <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-padrao border border-borda bg-superficie px-2.5 text-xs font-medium text-texto-2">
      <Copy className="size-3.5" />
      <span className="hidden sm:inline">{rotulo}</span>
    </span>
  );
}

/**
 * Demonstração do hero (spec 002, ADR-005): a tela de detalhe do pedido do app, do pedido
 * criado ao valor cobrado. Ilustrativa (P12): número, código e horários fictícios. A figura é
 * descrita por texto e as partes animadas ficam fora da árvore de acessibilidade. Pausa por
 * botão, fora da tela e com a aba oculta; com menos movimento, mostra o quadro final.
 */
export function DemoPedido(conteudo: Propriedades) {
  const referencia = useRef<HTMLDivElement>(null);
  const { estado, etapa, pausado, estatico, alternarPausa } = useCicloDemo(referencia);
  const indice = estado.indice;
  const temNumero = indice >= 1;
  const temCodigo = indice >= 3;
  const concluido = etapa === 'concluido';
  const relogio = formatarRelogio(
    janelaRestante(estado, conteudo.janelaSegundos, conteudo.escalaAguardando),
  );

  return (
    <figure className="relative mx-auto w-full max-w-[32rem] lg:mr-0">
      <div ref={referencia} role="img" aria-label={conteudo.rotulo} data-etapa={etapa}>
        <MolduraJanela endereco={conteudo.endereco} className="claro">
          <div aria-hidden="true" className="p-5 sm:p-6">
            {/* Cabeçalho do pedido: nível, valor e status */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-texto-2">{conteudo.rotuloPedido}</p>
                <p className="mt-0.5 text-lg font-semibold tracking-tight">
                  {conteudo.nivel} · <span className="dado">{conteudo.valor}</span>
                </p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-500 ${
                  temCodigo
                    ? 'bg-destaque-suave text-destaque-forte'
                    : 'bg-superficie-2 text-texto-2'
                }`}
              >
                {temCodigo ? (
                  <Check className="size-3.5" strokeWidth={2.75} />
                ) : (
                  <span className="size-1.5 rounded-full bg-texto-3 motion-safe:animate-pulsar" />
                )}
                {conteudo.etapas[indice]}
              </span>
            </div>

            {/* Número */}
            <div className="mt-5 flex items-center justify-between gap-3 rounded-cartao border border-borda px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-texto-2">{conteudo.rotuloNumero}</p>
                <div className="relative mt-0.5 h-7">
                  <p
                    className={`dado absolute inset-0 text-base font-semibold whitespace-nowrap sm:text-xl ${transicao} ${temNumero ? visivel : oculto}`}
                  >
                    {conteudo.numero}
                  </p>
                  <p
                    className={`absolute inset-0 flex items-center gap-2 text-sm text-texto-2 ${transicao} ${temNumero ? oculto : visivel}`}
                  >
                    <LoaderCircle className="size-4 motion-safe:animate-girar" />
                    {conteudo.buscandoNumero}
                  </p>
                </div>
              </div>
              <CopiarFalso rotulo={conteudo.copiar} />
            </div>

            {/* Código */}
            <div
              className={`mt-3 rounded-cartao border px-4 py-3 transition-colors duration-500 ${
                temCodigo
                  ? 'border-destaque-borda bg-destaque-suave'
                  : 'border-borda bg-superficie-2'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-texto-2">{conteudo.rotuloCodigo}</p>
                <CopiarFalso rotulo={conteudo.copiar} />
              </div>
              <div className="relative mt-1 h-12">
                <p
                  className={`dado absolute inset-0 flex items-center gap-2 text-4xl font-bold sm:gap-3 ${transicao} ${temCodigo ? visivel : oculto}`}
                >
                  {conteudo.codigo.map((digito, posicao) => (
                    // O código é fixo; a posição identifica o dígito.
                    <span key={posicao}>{digito}</span>
                  ))}
                </p>
                <p
                  className={`absolute inset-0 flex items-center gap-2 text-sm text-texto-2 ${transicao} ${temCodigo ? oculto : visivel}`}
                >
                  <LoaderCircle className="size-4 motion-safe:animate-girar" />
                  {conteudo.aguardandoCodigo}
                </p>
              </div>
            </div>

            {/* Janela, tentativa e valor */}
            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-texto-2">{conteudo.rotuloJanela}</dt>
                <dd className="mt-0.5">
                  <span className="dado text-base font-semibold">{relogio}</span>{' '}
                  <span className="block whitespace-nowrap text-texto-2 sm:inline">
                    <span className="hidden sm:inline">· </span>
                    {conteudo.tentativa}
                  </span>
                </dd>
              </div>
              <div className="text-right">
                <dt className="dado text-texto-2">{conteudo.valor}</dt>
                <dd
                  className={`mt-0.5 text-sm font-semibold transition-colors duration-500 ${concluido ? 'text-destaque' : 'text-texto'}`}
                >
                  {concluido ? conteudo.cobrado : conteudo.reservado}
                </dd>
              </div>
            </dl>

            {/* Linha do tempo */}
            <ol className="mt-5 space-y-2 border-t border-borda pt-4">
              {conteudo.linhaDoTempo.map((passo, posicao) => {
                const feito = indice >= posicao;
                return (
                  <li key={passo.titulo} className="flex items-center gap-3 text-[13px]">
                    <span
                      className={`size-2 shrink-0 rounded-full transition-colors duration-500 ${feito ? 'bg-acento' : 'border border-borda-forte'}`}
                    />
                    <span
                      className={`flex-1 transition-colors duration-500 ${feito ? 'font-medium text-texto' : 'text-texto-3'}`}
                    >
                      {passo.titulo}
                    </span>
                    <span
                      className={`dado text-[11px] text-texto-2 transition-opacity duration-500 ${feito ? 'opacity-100' : 'opacity-0'}`}
                    >
                      {passo.hora}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </MolduraJanela>
      </div>

      <figcaption className="mt-4 flex items-center justify-between gap-3 text-xs text-texto-2">
        <span>{conteudo.legenda}</span>
        {estatico ? null : (
          <button
            type="button"
            onClick={alternarPausa}
            className="inline-flex items-center gap-1.5 rounded-full border border-texto/30 px-2.5 py-1 font-semibold text-texto transition-colors hover:border-texto hover:bg-texto hover:text-inverso"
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
