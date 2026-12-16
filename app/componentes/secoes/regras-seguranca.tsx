import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import type { conteudoRegras } from '~/conteudo/produto';

interface Propriedades {
  regras: typeof conteudoRegras;
}

/** Regras de cobrança na mesa, as mesmas quatro que o app mostra antes de cada pedido (RF12). */
export function RegrasSeguranca({ regras }: Propriedades) {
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
        data-cascata=""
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
    </Secao>
  );
}
