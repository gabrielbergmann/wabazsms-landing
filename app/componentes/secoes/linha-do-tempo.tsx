import { CircleSlash, Undo2 } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoComoFunciona } from '~/conteudo/como-funciona';

type Propriedades = typeof conteudoComoFunciona.linhaDoTempo;

const iconesFinais = [Undo2, CircleSlash] as const;

/** Linha do tempo de um pedido, com horários ilustrativos, e o que acontece sem código. */
export function LinhaDoTempo({ sobretitulo, titulo, subtitulo, etapas, finais }: Propriedades) {
  return (
    <Secao rotuloId="titulo-linha-do-tempo">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <CabecalhoSecao
            id="titulo-linha-do-tempo"
            sobretitulo={sobretitulo}
            titulo={titulo}
            subtitulo={subtitulo}
            alinhamento="esquerda"
          />
          <div
            data-revelar=""
            className="mt-10 rounded-bloco border border-borda bg-superficie-2 p-6"
          >
            <h3 className="font-semibold">{finais.titulo}</h3>
            <ul className="mt-4 space-y-4">
              {finais.itens.map((item, indice) => {
                const Icone = iconesFinais[indice] ?? Undo2;
                return (
                  <li key={item.titulo} className="flex gap-3">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-padrao bg-superficie text-texto-2 shadow-cartao">
                      <Icone aria-hidden="true" className="size-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{item.titulo}</span>
                      <span className="block text-sm leading-relaxed text-texto-2">
                        {item.texto}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <ol className="relative rounded-bloco border border-borda bg-superficie p-6 shadow-elevada sm:p-9">
          {etapas.map((etapa, indice) => {
            const ultima = indice === etapas.length - 1;
            return (
              <li
                key={etapa.titulo}
                data-revelar=""
                className={`relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 pb-8 last:pb-0 ${atrasoRevelar(indice)}`}
              >
                {ultima ? null : (
                  <span
                    aria-hidden="true"
                    className="absolute top-7 bottom-0 left-[11px] w-px bg-borda-forte"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-0.5 size-[23px] rounded-full border-[5px] ${ultima ? 'border-texto bg-branco' : 'border-fundo bg-acento'}`}
                />
                <div>
                  <p className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-[17px] font-semibold tracking-tight">{etapa.titulo}</span>
                    <span className="font-mono text-xs text-texto-2">{etapa.hora}</span>
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-texto-2">{etapa.texto}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Secao>
  );
}
