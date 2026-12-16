import { Check, Link2 } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoPrecos } from '~/conteudo/precos';

type Propriedades = typeof conteudoPrecos.indicacao;

/** Programa de indicação: como funciona, as regras e a mensagem pronta para o WhatsApp. */
export function Indicacao({
  sobretitulo,
  titulo,
  subtitulo,
  passos,
  exemplo,
  tituloRegras,
  regras,
  mensagem,
}: Propriedades) {
  return (
    <Secao rotuloId="titulo-indicacao" id="indicacao">
      <CabecalhoSecao
        id="titulo-indicacao"
        sobretitulo={sobretitulo}
        titulo={titulo}
        subtitulo={subtitulo}
      />
      <ol className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
        {passos.map((passo, indice) => (
          <li
            key={passo.titulo}
            data-revelar=""
            className={`rounded-bloco border border-borda bg-superficie p-7 shadow-cartao ${atrasoRevelar(indice)}`}
          >
            <p className="dado text-sm font-semibold text-destaque">
              {String(indice + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{passo.titulo}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-texto-2">{passo.texto}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center text-sm font-medium text-texto">{exemplo}</p>

      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div data-revelar="" className="rounded-bloco border-2 border-texto p-7 sm:p-9">
          <h3 className="text-lg font-semibold">{tituloRegras}</h3>
          <ul data-cascata="" className="mt-5 space-y-3">
            {regras.map((regra) => (
              <li key={regra} className="flex gap-3 text-[15px] leading-relaxed">
                <Check
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-destaque"
                  strokeWidth={2.5}
                />
                {regra}
              </li>
            ))}
          </ul>
        </div>
        <figure data-revelar="">
          <div className="rounded-bloco border border-borda bg-superficie p-5 shadow-cartao sm:p-6">
            <p className="text-xs font-semibold text-texto-2">{mensagem.rotulo}</p>
            <div className="mt-3 rounded-padrao rounded-tl-none bg-destaque-suave p-4 text-[15px] leading-relaxed text-texto">
              <p>{mensagem.texto}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-sm font-semibold break-all text-destaque-forte">
                <Link2 aria-hidden="true" className="size-4 shrink-0" />
                {mensagem.link}
              </p>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs text-texto-2">
            {mensagem.legenda}
          </figcaption>
        </figure>
      </div>
    </Secao>
  );
}
