import { Secao } from '~/componentes/ui/secao';
import type { conteudoSeguranca } from '~/conteudo/produto';

type Propriedades = typeof conteudoSeguranca;

/** Carteira e acesso: o que organiza a operação além do número, em lista de definições. */
export function CarteiraAcesso({ titulo, itens }: Propriedades) {
  return (
    <Secao rotuloId="titulo-carteira-acesso" id="carteira-acesso">
      <div
        data-revelar=""
        className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
      >
        <h2 id="titulo-carteira-acesso" className="titulo-secao max-w-md text-[2.1rem] sm:text-5xl">
          {titulo}
        </h2>
        <dl data-cascata="" className="border-t border-borda">
          {itens.map((item) => (
            <div
              key={item.titulo}
              className="grid grid-cols-1 gap-1 border-b border-borda py-4 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-6"
            >
              <dt className="flex items-center gap-2.5 font-semibold">
                <span aria-hidden="true" className="size-2 shrink-0 bg-acento" />
                {item.titulo}
              </dt>
              <dd className="text-[15px] leading-relaxed text-texto-2">{item.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Secao>
  );
}
