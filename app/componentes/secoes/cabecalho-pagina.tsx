import type { CabecalhoDePagina } from '~/conteudo/tipos';

/**
 * Topo das páginas internas, com o único h1 da página: uma faixa de plástico laranja com o
 * recorte do chip no canto, a mesma matéria do cartão da Início.
 */
export function CabecalhoPagina({ titulo, destaque, introducao }: CabecalhoDePagina) {
  return (
    <section aria-labelledby="titulo-pagina" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="recorte-chip relative mx-auto max-w-7xl overflow-hidden rounded-bloco bg-plastico">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 96"
          className="absolute top-8 right-8 hidden w-28 lg:block"
        >
          <path d="M0 0h96l24 24v72H0Z" className="fill-ouro" />
          <path
            d="M0 32h40m40 0h40M0 64h40m40 0h40M40 0v96m40-96v96"
            className="stroke-ouro-escuro"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <div className="px-6 pt-14 pb-14 sm:px-12 sm:pt-20 sm:pb-16">
          <h1
            id="titulo-pagina"
            className="display max-w-4xl text-[2.4rem] text-texto sm:text-6xl lg:text-[4.25rem]"
          >
            {titulo}
            {destaque ? (
              <>
                {' '}
                <span className="block">{destaque}</span>
              </>
            ) : null}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-tinta-plastico">
            {introducao}
          </p>
        </div>
      </div>
    </section>
  );
}
