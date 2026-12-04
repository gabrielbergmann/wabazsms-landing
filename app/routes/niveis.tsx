import type { Route } from './+types/niveis';
import { CabecalhoPagina } from '~/componentes/secoes/cabecalho-pagina';
import { CartoesNiveis } from '~/componentes/secoes/cartoes-niveis';
import { ChamadaFinal } from '~/componentes/secoes/chamada-final';
import { EscolhaNivel } from '~/componentes/secoes/escolha-nivel';
import { PerguntasObjecoes } from '~/componentes/secoes/perguntas-objecoes';
import { TabelaNiveis } from '~/componentes/secoes/tabela-niveis';
import { conteudoNiveis as conteudo, conteudoSecaoNiveis, dadosNiveis } from '~/conteudo/niveis';
import { perguntasNiveis } from '~/conteudo/perguntas-frequentes';
import { dadosEstruturadosBase } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudo.seo),
  ...dadosEstruturadosBase(),
];

export default function PaginaNiveis() {
  return (
    <>
      <CabecalhoPagina {...conteudo.cabecalho} />
      <section aria-labelledby="titulo-cartoes-niveis" className="px-0 pb-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-12">
          <h2 id="titulo-cartoes-niveis" className="sr-only">
            {conteudoSecaoNiveis.titulo}
          </h2>
          <CartoesNiveis
            niveis={dadosNiveis}
            rotuloPreco={conteudoSecaoNiveis.rotuloPreco}
            aviso={conteudoSecaoNiveis.aviso}
            localChamada="pagina_niveis"
          />
        </div>
      </section>
      <TabelaNiveis />
      <EscolhaNivel escolha={conteudo.escolha} emTodos={conteudo.emTodos} />
      <PerguntasObjecoes {...conteudo.perguntas} perguntas={perguntasNiveis} />
      <ChamadaFinal />
    </>
  );
}
