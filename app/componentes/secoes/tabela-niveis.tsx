import { Check, Minus } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { conteudoNiveis, dadosNiveis, type CelulaComparacao } from '~/conteudo/niveis';

const { tabela } = conteudoNiveis;
const classeCelula = 'px-2.5 py-3 align-top sm:px-6 sm:py-4 sm:align-middle';
const classeColunaGold = 'bg-destaque-suave';

function Celula({ valor }: { valor: CelulaComparacao }) {
  if (typeof valor === 'string') return <span className="font-medium text-texto">{valor}</span>;
  return valor ? (
    <span className="inline-flex items-center gap-1.5 text-destaque">
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-acento text-branco">
        <Check aria-hidden="true" className="size-3" strokeWidth={3} />
      </span>
      <span className="sr-only">{tabela.sim}</span>
    </span>
  ) : (
    <span className="inline-flex items-center text-texto-3">
      <Minus aria-hidden="true" className="size-4" />
      <span className="sr-only">{tabela.nao}</span>
    </span>
  );
}

/** Comparação dos níveis com preço e tentativas marcados para revisão (RF15). */
export function TabelaNiveis() {
  return (
    <Secao rotuloId="titulo-tabela-niveis" fundo="superficie">
      <CabecalhoSecao
        id="titulo-tabela-niveis"
        titulo={tabela.titulo}
        subtitulo={tabela.subtitulo}
      />
      <div
        data-revelar=""
        className="mt-14 overflow-x-auto rounded-bloco border border-borda bg-superficie shadow-cartao"
      >
        <table className="w-full border-collapse text-left text-[13px] sm:min-w-[44rem] sm:text-[15px]">
          <caption className="sr-only">{tabela.legenda}</caption>
          <thead>
            <tr>
              <th scope="col" className={`${classeCelula} w-1/3 font-medium sm:w-2/5 text-texto-2`}>
                {tabela.rotuloCriterio}
              </th>
              {dadosNiveis.map((nivel) => (
                <th
                  key={nivel.id}
                  scope="col"
                  className={`${classeCelula} text-sm font-semibold text-texto sm:text-base ${nivel.id === 'gold' ? classeColunaGold : ''}`}
                >
                  {nivel.nome}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tabela.linhas.map((linha) => (
              <tr
                key={linha.criterio}
                className="border-t border-borda transition-colors hover:bg-fundo"
              >
                <th scope="row" className={`${classeCelula} font-normal text-texto-2`}>
                  {linha.criterio}
                </th>
                {dadosNiveis.map((nivel) => (
                  <td
                    key={nivel.id}
                    className={`${classeCelula} ${nivel.id === 'gold' ? classeColunaGold : ''}`}
                  >
                    <Celula valor={linha.valores[nivel.id]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Secao>
  );
}
