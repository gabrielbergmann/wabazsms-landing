import type { conteudoInicio } from '~/conteudo/inicio';

type Propriedades = typeof conteudoInicio.fatos;

/**
 * As regras do produto como a impressão miúda do verso do cartão, logo abaixo dele: uma linha
 * de texto, sem número gigante (RF06). Nunca estatística de uso.
 */
export function FaixaFatos({ titulo, itens }: Propriedades) {
  return (
    <section aria-labelledby="titulo-fatos" className="px-3 sm:px-5">
      <h2 id="titulo-fatos" className="sr-only">
        {titulo}
      </h2>
      <dl className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-3 py-5 text-[13px] text-texto-2 sm:px-12">
        {itens.map((item) => (
          <div
            key={item.rotulo}
            className="flex flex-row-reverse items-baseline justify-end gap-1.5"
          >
            <dt>{item.rotulo}</dt>
            <dd className="dado font-bold text-texto">{item.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
