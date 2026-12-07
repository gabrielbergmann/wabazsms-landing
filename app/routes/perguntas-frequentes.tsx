import type { Route } from './+types/perguntas-frequentes';
import { CabecalhoPagina } from '~/componentes/secoes/cabecalho-pagina';
import { ChamadaFinal } from '~/componentes/secoes/chamada-final';
import { ListaPerguntas } from '~/componentes/secoes/lista-perguntas';
import {
  conteudoPerguntasFrequentes as conteudo,
  gruposPerguntas,
  todasPerguntas,
} from '~/conteudo/perguntas-frequentes';
import { dadosEstruturadosBase, montarPaginaPerguntas } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudo.seo),
  ...dadosEstruturadosBase(),
  { 'script:ld+json': montarPaginaPerguntas(todasPerguntas) },
];

const idGrupo = (indice: number) => `grupo-perguntas-${String(indice + 1)}`;

export default function PaginaPerguntasFrequentes() {
  return (
    <>
      <CabecalhoPagina {...conteudo.cabecalho} />
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 py-16 sm:px-12 sm:py-24 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label={conteudo.rotuloIndice} className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-bold text-texto">{conteudo.rotuloIndice}</p>
          <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {gruposPerguntas.map((grupo, indice) => (
              <li key={grupo.titulo}>
                <a
                  href={`#${idGrupo(indice)}`}
                  className="block rounded-padrao border border-borda bg-superficie px-3 py-1.5 text-sm text-texto-2 transition-colors hover:border-borda-forte hover:text-texto lg:border-transparent lg:bg-transparent lg:hover:bg-superficie"
                >
                  {grupo.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-16">
          {gruposPerguntas.map((grupo, indice) => (
            <section
              key={grupo.titulo}
              aria-labelledby={idGrupo(indice)}
              data-revelar=""
              className="scroll-mt-24"
            >
              <h2
                id={idGrupo(indice)}
                className="mb-6 scroll-mt-24 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
              >
                {grupo.titulo}
              </h2>
              <ListaPerguntas perguntas={grupo.perguntas} />
            </section>
          ))}
        </div>
      </div>
      <ChamadaFinal />
    </>
  );
}
