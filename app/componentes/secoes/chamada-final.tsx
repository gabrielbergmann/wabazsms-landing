import { Check } from 'lucide-react';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { ChipSim } from '~/componentes/ui/chip-sim';
import { LinkEntrar } from '~/componentes/ui/link-entrar';
import { conteudoChamadaFinal } from '~/conteudo/produto';

/** Chamada final (RF14): o verso do cartão do chip, com "Criar conta" e "Entrar". */
export function ChamadaFinal() {
  const { sobretitulo, titulo, texto, garantias, observacao } = conteudoChamadaFinal;
  return (
    <section aria-labelledby="titulo-chamada-final" className="px-3 py-16 sm:px-5 sm:py-24">
      <div
        data-revelar=""
        className="recorte-chip relative mx-auto max-w-7xl overflow-hidden rounded-bloco bg-plastico px-6 py-16 sm:px-12 sm:py-20"
      >
        <div className="grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="titulo-chamada-final" className="display max-w-3xl text-[2.4rem] sm:text-6xl">
              {titulo}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-tinta-plastico">
              {texto}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ChamadaCriarConta local="chamada_final" tamanho="xl" comSeta />
              <LinkEntrar local="chamada_final" variante="secundario" tamanho="xl" />
            </div>
          </div>
          <div className="lg:pb-1">
            <ChipSim className="w-24" />
            <p className="mt-6 text-xl font-extrabold tracking-[-0.02em] [font-stretch:115%]">
              {sobretitulo}
            </p>
            <ul className="mt-4 space-y-2">
              {garantias.map((garantia) => (
                <li key={garantia} className="flex items-center gap-2 text-sm font-medium">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.75} />
                  {garantia}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-tinta-plastico">{observacao}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
