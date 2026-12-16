import { Check } from 'lucide-react';
import type { LocalCriarConta } from '~/analytics/eventos';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { ChipSim } from '~/componentes/ui/chip-sim';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { OpcaoDdd } from '~/conteudo/precos';

interface Propriedades {
  opcoes: readonly OpcaoDdd[];
  aviso: string;
  localChamada: LocalCriarConta;
}

const metalOpcao = { aleatorio: 'prata', fixo: 'ouro' } as const;

/**
 * DDD aleatório e DDD fixo como dois cartões de chip, com o preço final à vista. A opção com
 * selo é o cartão escuro com o recorte do chip.
 */
export function CartoesPrecos({ opcoes, aviso, localChamada }: Propriedades) {
  return (
    <>
      <ul className="mx-auto mt-16 grid max-w-5xl grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6">
        {opcoes.map((opcao, indice) => {
          const destaque = opcao.selo !== undefined;
          return (
            <li key={opcao.id} data-revelar="" className={atrasoRevelar(indice)}>
              <article
                aria-labelledby={`opcao-${opcao.id}`}
                className={`relative flex h-full flex-col rounded-bloco p-7 transition-[translate,box-shadow] duration-300 ease-saida motion-safe:hover:-translate-y-1 sm:p-8 ${
                  destaque
                    ? 'escuro recorte-chip bg-noite'
                    : 'border-2 border-texto/10 bg-superficie shadow-cartao hover:shadow-elevada'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <ChipSim metal={metalOpcao[opcao.id]} className="w-16" />
                  {destaque ? (
                    <p className="rounded-full bg-acento px-3 py-1 text-xs font-bold text-branco sm:mr-4">
                      {opcao.selo}
                    </p>
                  ) : null}
                </div>
                <h3
                  id={`opcao-${opcao.id}`}
                  className="mt-7 text-2xl font-extrabold tracking-[-0.03em] [font-stretch:120%]"
                >
                  {opcao.nome}
                </h3>
                <p className="mt-1 text-[15px] text-texto-2">{opcao.frase}</p>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="dado text-5xl font-bold tracking-tight">{opcao.preco}</span>
                  <span className="text-sm text-texto-2">{opcao.unidade}</span>
                </p>
                <p
                  className={`mt-6 border-y py-3 text-sm font-semibold ${destaque ? 'border-texto/25' : 'border-borda'}`}
                >
                  {opcao.resumo}
                </p>
                <ul data-cascata="" className="mt-5 flex-1 space-y-3">
                  {opcao.itens.map((item) => (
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
                <p className="mt-6 text-sm text-texto-2">{opcao.paraQuem}</p>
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
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-texto-2">{aviso}</p>
    </>
  );
}
