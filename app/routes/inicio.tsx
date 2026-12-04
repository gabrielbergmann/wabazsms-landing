import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import type { Route } from './+types/inicio';
import { AtivacaoWaba } from '~/componentes/secoes/ativacao-waba';
import { CartoesNiveis } from '~/componentes/secoes/cartoes-niveis';
import { ChamadaFinal } from '~/componentes/secoes/chamada-final';
import { FaixaFatos } from '~/componentes/secoes/faixa-fatos';
import { GestaoBms } from '~/componentes/secoes/gestao-bms';
import { Hero } from '~/componentes/secoes/hero';
import { JeitoAntigo } from '~/componentes/secoes/jeito-antigo';
import { LandingVerificacao } from '~/componentes/secoes/landing-verificacao';
import { Passos } from '~/componentes/secoes/passos';
import { PerguntasObjecoes } from '~/componentes/secoes/perguntas-objecoes';
import { RegrasSeguranca } from '~/componentes/secoes/regras-seguranca';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { conteudoInicio } from '~/conteudo/inicio';
import { conteudoSecaoNiveis, dadosNiveis } from '~/conteudo/niveis';
import { perguntasResumo } from '~/conteudo/perguntas-frequentes';
import {
  conteudoAtivacaoWaba,
  conteudoGestaoBms,
  conteudoLandingVerificacao,
  conteudoPassos,
  conteudoRegras,
  conteudoSeguranca,
} from '~/conteudo/produto';
import { dadosEstruturadosBase } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudoInicio.seo),
  ...dadosEstruturadosBase(),
];

const niveis = conteudoSecaoNiveis;

// Ordem da Início (spec 002, RF01 e ADR-012): a promessa e a demonstração, a regra de
// cobrança, os níveis, as três frentes de quem opera BM (BMs conectadas, ativação na WABA e
// site de verificação), a equipe junto das regras, as objeções e a chamada final.
export default function PaginaInicio() {
  return (
    <>
      <Hero {...conteudoInicio.hero} />
      <FaixaFatos {...conteudoInicio.fatos} />
      <JeitoAntigo {...conteudoInicio.jeitoAntigo} />
      <Passos {...conteudoPassos} />
      <Secao rotuloId="titulo-niveis" id="niveis">
        <CabecalhoSecao
          id="titulo-niveis"
          sobretitulo={niveis.sobretitulo}
          titulo={niveis.titulo}
          subtitulo={niveis.subtitulo}
        />
        <CartoesNiveis
          niveis={dadosNiveis}
          rotuloPreco={niveis.rotuloPreco}
          aviso={niveis.aviso}
          localChamada="niveis"
        />
        <p className="mt-3 text-center">
          <Link
            to={niveis.linkComparar.caminho}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-destaque"
          >
            {niveis.linkComparar.rotulo}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </p>
      </Secao>
      <GestaoBms {...conteudoGestaoBms} />
      <AtivacaoWaba {...conteudoAtivacaoWaba} />
      <LandingVerificacao {...conteudoLandingVerificacao} />
      <RegrasSeguranca regras={conteudoRegras} seguranca={conteudoSeguranca} />
      <PerguntasObjecoes {...conteudoInicio.perguntas} perguntas={perguntasResumo} />
      <ChamadaFinal />
    </>
  );
}
