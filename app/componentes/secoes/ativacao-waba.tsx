import { Check, MessageSquareText, ShieldCheck } from 'lucide-react';
import { Secao } from '~/componentes/ui/secao';
import { SeloSecao } from '~/componentes/ui/selo-secao';
import type { conteudoAtivacaoWaba } from '~/conteudo/produto';

type Propriedades = typeof conteudoAtivacaoWaba;

// Cada etapa acende em sequência quando o bloco é revelado (classes inteiras, sem estilo inline).
const atrasosEtapa = ['delay-300', 'delay-500', 'delay-700', 'delay-900', 'delay-1100'] as const;

/** Diferencial: o número entra na WABA e o código é confirmado sozinho (RF10). */
export function AtivacaoWaba({
  selo,
  titulo,
  texto,
  rotuloFluxo,
  origem,
  destino,
  fluxo,
  itens,
  aviso,
}: Propriedades) {
  return (
    <Secao rotuloId="titulo-ativacao-waba" id="ativacao-waba">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div data-revelar="">
          <SeloSecao>{selo}</SeloSecao>
          <h2 id="titulo-ativacao-waba" className="titulo-secao text-[2.1rem] sm:text-5xl">
            {titulo}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-texto-2">{texto}</p>
          <ul data-cascata="" className="mt-8 space-y-3">
            {itens.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] text-texto">
                <Check
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-destaque"
                  strokeWidth={2.5}
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-texto-2">{aviso}</p>
        </div>

        <div
          data-revelar=""
          className="group/fluxo relative rounded-bloco border border-borda bg-superficie p-6 shadow-elevada sm:p-8"
        >
          <div aria-hidden="true" className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1.5 rounded-cartao border border-borda bg-fundo px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap sm:gap-2 sm:px-3 sm:py-2 sm:text-sm">
              <span className="hidden size-7 items-center justify-center rounded-padrao bg-acento text-branco min-[360px]:inline-flex">
                <MessageSquareText className="size-4" />
              </span>
              {origem}
            </span>
            <span className="relative h-0 min-w-3 flex-1 border-t-2 border-dashed border-borda-forte">
              <span className="absolute -top-1 size-2 rounded-full bg-acento motion-safe:animate-viajar" />
            </span>
            <span className="flex items-center gap-1.5 rounded-cartao border border-borda bg-fundo px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap sm:gap-2 sm:px-3 sm:py-2 sm:text-sm">
              <span className="hidden size-7 items-center justify-center rounded-padrao bg-noite text-branco min-[360px]:inline-flex">
                <ShieldCheck className="size-4" />
              </span>
              {destino}
            </span>
          </div>

          <h3 className="mt-8 text-sm font-bold text-texto">{rotuloFluxo}</h3>
          <ol data-cascata="" className="mt-4">
            {fluxo.map((etapa, indice) => (
              <li key={etapa.titulo} className="relative flex gap-4 pb-5 last:pb-0">
                {indice < fluxo.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-8 bottom-0 left-[13px] w-px bg-borda"
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className={`relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-acento text-branco transition-[scale,opacity] duration-500 ease-saida group-data-[revelar=oculto]/fluxo:scale-50 group-data-[revelar=oculto]/fluxo:opacity-0 ${atrasosEtapa[indice] ?? ''}`}
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span className="pt-0.5">
                  <span className="block text-[15px] font-semibold">{etapa.titulo}</span>
                  <span className="block text-sm text-texto-2">{etapa.detalhe}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Secao>
  );
}
