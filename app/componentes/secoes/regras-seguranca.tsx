import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoRegras, conteudoSeguranca } from '~/conteudo/produto';

interface Propriedades {
  regras: typeof conteudoRegras;
  seguranca?: typeof conteudoSeguranca;
}

/** Regras de cobrança na mesa e, opcionalmente, os controles de segurança (RF12). */
export function RegrasSeguranca({ regras, seguranca }: Propriedades) {
  return (
    <Secao rotuloId="titulo-regras" id="regras">
      <CabecalhoSecao
        id="titulo-regras"
        sobretitulo={regras.sobretitulo}
        titulo={regras.titulo}
        subtitulo={regras.subtitulo}
      />
      <ol
        data-revelar=""
        className="escuro recorte-chip mt-16 grid grid-cols-1 overflow-hidden rounded-bloco bg-noite px-2 sm:grid-cols-2 sm:px-4 [&>li]:border-texto/20 max-sm:[&>li+li]:border-t sm:[&>li:nth-child(n+3)]:border-t sm:[&>li:nth-child(even)]:border-l"
      >
        {regras.regras.map((regra) => (
          <li key={regra.numero} className="p-7 sm:p-9">
            <div>
              <h3 className="text-xl font-extrabold tracking-[-0.02em] [font-stretch:112%] sm:text-2xl">
                {regra.titulo}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-texto-2">{regra.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      {seguranca ? (
        <div className="mt-24 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h3 className="titulo-secao max-w-md text-2xl sm:text-3xl">{seguranca.titulo}</h3>
            <dl className="mt-8 border-t border-borda">
              {seguranca.itens.map((item) => (
                <div
                  key={item.titulo}
                  className="grid grid-cols-1 gap-1 border-b border-borda py-4 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="flex items-center gap-2.5 font-semibold">
                    <span aria-hidden="true" className="size-2 shrink-0 bg-acento-claro" />
                    {item.titulo}
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-texto-2">{item.texto}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure
            data-revelar=""
            className={`overflow-hidden rounded-bloco bg-noite text-branco shadow-elevada ${atrasoRevelar(2)}`}
          >
            <div className="flex items-center justify-between border-b border-branco/10 px-5 py-3">
              <span className="font-mono text-xs text-borda-forte">
                {seguranca.registro.titulo}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-acento-claro">
                <span className="size-1.5 rounded-full bg-acento-claro motion-safe:animate-pulsar" />
                {seguranca.registro.status}
              </span>
            </div>
            <ol
              aria-label={seguranca.registro.titulo}
              className="divide-y divide-branco/5 font-mono text-[12.5px]"
            >
              {seguranca.registro.linhas.map((linha) => (
                <li
                  key={linha.hora}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-0.5 px-5 py-3.5"
                >
                  <span className="text-borda-forte">{linha.hora}</span>
                  <span className="text-branco">{linha.acao}</span>
                  <span className="text-borda-forte">{linha.autor}</span>
                  <span className="text-acento-claro">{linha.valor}</span>
                </li>
              ))}
            </ol>
            <figcaption className="border-t border-branco/10 px-5 py-2.5 text-[11px] text-borda-forte">
              {seguranca.registro.legenda}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </Secao>
  );
}
