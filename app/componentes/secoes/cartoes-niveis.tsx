import { Check } from 'lucide-react';
import type { LocalCriarConta } from '~/analytics/eventos';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { ChipSim } from '~/componentes/ui/chip-sim';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { Nivel } from '~/conteudo/niveis';

interface Propriedades {
  niveis: readonly Nivel[];
  rotuloPreco: string;
  aviso: string;
  localChamada: LocalCriarConta;
}

const metalNivel = { bronze: 'bronze', silver: 'prata', gold: 'ouro' } as const;

/**
 * Bronze, Silver e Gold como três cartões de chip: o metal do contato marca o nível e o
 * nível com selo é o cartão em plástico laranja (RF09).
 */
export function CartoesNiveis({ niveis, rotuloPreco, aviso, localChamada }: Propriedades) {
  return (
    <>
      <ul className="mt-16 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
        {niveis.map((nivel, indice) => {
          const destaque = nivel.selo !== undefined;
          return (
            <li key={nivel.id} data-revelar="" className={atrasoRevelar(indice)}>
              <article
                aria-labelledby={`nivel-${nivel.id}`}
                className={`relative flex h-full flex-col rounded-bloco p-7 transition-[translate,box-shadow] duration-300 ease-saida motion-safe:hover:-translate-y-1 sm:p-8 ${
                  destaque
                    ? 'recorte-chip bg-plastico'
                    : 'border-2 border-texto/10 bg-superficie shadow-cartao hover:shadow-elevada'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <ChipSim metal={metalNivel[nivel.id]} className="w-16" />
                  {destaque ? (
                    <p className="rounded-full bg-texto px-3 py-1 text-xs font-bold text-branco sm:mr-4">
                      {nivel.selo}
                    </p>
                  ) : null}
                </div>
                <h3
                  id={`nivel-${nivel.id}`}
                  className="mt-7 text-3xl font-extrabold tracking-[-0.03em] [font-stretch:120%]"
                >
                  {nivel.nome}
                </h3>
                <p
                  className={`mt-1 text-[15px] ${destaque ? 'text-tinta-plastico' : 'text-texto-2'}`}
                >
                  {nivel.frase}
                </p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums [font-stretch:115%]">
                    {nivel.preco}
                  </span>
                  <span
                    className={`text-sm whitespace-nowrap ${destaque ? 'text-tinta-plastico' : 'text-texto-2'}`}
                  >
                    {rotuloPreco}
                  </span>
                </p>
                <p
                  className={`mt-5 border-y py-3 text-sm font-semibold ${destaque ? 'border-texto/25' : 'border-borda'}`}
                >
                  {nivel.resumo}
                </p>
                <ul className="mt-5 flex-1 space-y-3">
                  {nivel.itens.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[15px]">
                      <Check
                        aria-hidden="true"
                        className={`mt-1 size-4 shrink-0 ${destaque ? 'text-texto' : 'text-destaque'}`}
                        strokeWidth={2.75}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className={`mt-6 text-sm ${destaque ? 'text-tinta-plastico' : 'text-texto-2'}`}>
                  {nivel.paraQuem}
                </p>
                <ChamadaCriarConta
                  local={localChamada}
                  variante={destaque ? 'destaque' : 'secundario'}
                  tamanho="lg"
                  comSeta
                  className="mt-6 w-full"
                />
              </article>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-center text-sm text-texto-2">{aviso}</p>
    </>
  );
}
