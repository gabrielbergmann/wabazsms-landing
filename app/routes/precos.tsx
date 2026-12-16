import type { Route } from './+types/precos';
import { CabecalhoPagina } from '~/componentes/secoes/cabecalho-pagina';
import { CartoesPrecos } from '~/componentes/secoes/cartoes-precos';
import { ChamadaFinal } from '~/componentes/secoes/chamada-final';
import { EscolhaDdd } from '~/componentes/secoes/escolha-ddd';
import { Indicacao } from '~/componentes/secoes/indicacao';
import { PerguntasObjecoes } from '~/componentes/secoes/perguntas-objecoes';
import { TabelaBonus } from '~/componentes/secoes/tabela-bonus';
import { perguntasPrecos } from '~/conteudo/perguntas-frequentes';
import { conteudoPrecos as conteudo, conteudoSecaoPrecos, dadosOpcoesDdd } from '~/conteudo/precos';
import { dadosEstruturadosBase, montarServicoNumero } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudo.seo),
  ...dadosEstruturadosBase(),
  { 'script:ld+json': montarServicoNumero() },
];

// Fundos alternados: cartões (fundo), bônus (superfície), escolha (fundo), indicação (fundo
// com cartões em superfície), perguntas (superfície) e a chamada final escura.
export default function PaginaPrecos() {
  return (
    <>
      <CabecalhoPagina {...conteudo.cabecalho} />
      <section aria-labelledby="titulo-cartoes-precos" className="px-0 pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-12">
          <h2 id="titulo-cartoes-precos" className="sr-only">
            {conteudoSecaoPrecos.titulo}
          </h2>
          <CartoesPrecos
            opcoes={dadosOpcoesDdd}
            aviso={conteudoSecaoPrecos.aviso}
            localChamada="pagina_precos"
          />
        </div>
      </section>
      <TabelaBonus bonus={conteudo.bonus} exemplo={conteudo.exemplo} />
      <EscolhaDdd escolha={conteudo.escolha} emTodos={conteudo.emTodos} />
      <Indicacao {...conteudo.indicacao} />
      <PerguntasObjecoes {...conteudo.perguntas} perguntas={perguntasPrecos} />
      <ChamadaFinal />
    </>
  );
}
