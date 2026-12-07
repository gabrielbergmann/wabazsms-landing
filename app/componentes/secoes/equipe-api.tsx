import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoComoFunciona } from '~/conteudo/como-funciona';

type Propriedades = typeof conteudoComoFunciona.equipe;

/** Organização, perfis e API, com um exemplo de chamada em bloco de código. */
export function EquipeApi({ sobretitulo, titulo, itens, codigo }: Propriedades) {
  return (
    <Secao rotuloId="titulo-equipe">
      <CabecalhoSecao id="titulo-equipe" sobretitulo={sobretitulo} titulo={titulo} />
      <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <ol className="border-t border-borda">
            {itens.map((item, indice) => (
              <li
                key={item.titulo}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-borda py-6"
              >
                <span aria-hidden="true" className="pt-1 font-mono text-sm text-destaque">
                  {String(indice + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-lg font-semibold tracking-tight">{item.titulo}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-texto-2">
                    {item.texto}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <div data-revelar="" className={`mt-8 ${atrasoRevelar(3)}`}>
            <ChamadaCriarConta local="como_funciona" tamanho="lg" comSeta />
          </div>
        </div>
        <figure
          data-revelar=""
          className={`overflow-hidden rounded-bloco bg-noite shadow-elevada ${atrasoRevelar(1)}`}
        >
          <figcaption className="flex items-center gap-2 border-b border-branco/10 px-5 py-3 font-mono text-xs text-borda-forte">
            <span aria-hidden="true" className="size-2 rounded-full bg-acento-claro" />
            {codigo.titulo}
          </figcaption>
          <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-relaxed text-superficie-3">
            <code>{codigo.linhas.join('\n')}</code>
          </pre>
          <p className="border-t border-branco/10 px-5 py-3 font-mono text-xs text-acento-claro">
            {codigo.evento}
          </p>
          <p className="border-t border-branco/10 px-5 py-2.5 text-[11px] text-borda-forte">
            {codigo.legenda}
          </p>
        </figure>
      </div>
    </Secao>
  );
}
