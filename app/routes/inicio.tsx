import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import type { Route } from './+types/inicio';
import { AtivacaoWaba } from '~/componentes/secoes/ativacao-waba';
import { CarteiraAcesso } from '~/componentes/secoes/carteira-acesso';
import { CartoesPrecos } from '~/componentes/secoes/cartoes-precos';
import { ChamadaFinal } from '~/componentes/secoes/chamada-final';
import { CompraLote } from '~/componentes/secoes/compra-lote';
import { FaixaFatos } from '~/componentes/secoes/faixa-fatos';
import { GestaoBms } from '~/componentes/secoes/gestao-bms';
import { IndicacaoDestaque } from '~/componentes/secoes/indicacao-destaque';
import { Hero } from '~/componentes/secoes/hero';
import { JeitoAntigo } from '~/componentes/secoes/jeito-antigo';
import { LandingVerificacao } from '~/componentes/secoes/landing-verificacao';
import { PerguntasObjecoes } from '~/componentes/secoes/perguntas-objecoes';
import { RegrasSeguranca } from '~/componentes/secoes/regras-seguranca';
import { ValorOperacao } from '~/componentes/secoes/valor-operacao';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { conteudoInicio } from '~/conteudo/inicio';
import { perguntasResumo } from '~/conteudo/perguntas-frequentes';
import { conteudoSecaoPrecos, dadosOpcoesDdd } from '~/conteudo/precos';
import {
  conteudoAtivacaoWaba,
  conteudoCompraLote,
  conteudoGestaoBms,
  conteudoLandingVerificacao,
  conteudoRegras,
  conteudoSeguranca,
} from '~/conteudo/produto';
import { dadosEstruturadosBase } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudoInicio.seo),
  ...dadosEstruturadosBase(),
];

const precos = conteudoSecaoPrecos;

// Ordem da Início: a promessa e a demonstração, o fluxo manual que o produto substitui, as
// frentes de quem opera BM (ativação na WABA, compra em lote e BMs conectadas), os preços, a
// indicação, os recursos e, logo abaixo deles, o site de verificação (detalhe de um dos
// cartões), as regras de cobrança, a carteira e o acesso, as objeções e a chamada final.
export default function PaginaInicio() {
  return (
    <>
      <Hero {...conteudoInicio.hero} />
      <FaixaFatos {...conteudoInicio.fatos} />
      <JeitoAntigo {...conteudoInicio.jeitoAntigo} />
      <AtivacaoWaba {...conteudoAtivacaoWaba} />
      <CompraLote {...conteudoCompraLote} />
      <GestaoBms {...conteudoGestaoBms} />
      {/* O id "niveis" fica para não quebrar âncoras antigas; a seção agora mostra os preços. */}
      <Secao rotuloId="titulo-precos" id="niveis">
        <CabecalhoSecao
          id="titulo-precos"
          sobretitulo={precos.sobretitulo}
          titulo={precos.titulo}
          subtitulo={precos.subtitulo}
        />
        <p className="mx-auto mt-6 w-fit rounded-full bg-destaque-suave px-4 py-1.5 text-center text-sm font-semibold text-destaque-forte">
          {precos.boasVindas}
        </p>
        <CartoesPrecos opcoes={dadosOpcoesDdd} aviso={precos.aviso} localChamada="precos" />
        <p className="mt-3 text-center">
          <Link
            to={precos.linkPrecos.caminho}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-destaque"
          >
            {precos.linkPrecos.rotulo}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </p>
      </Secao>
      <IndicacaoDestaque />
      <ValorOperacao {...conteudoInicio.valor} />
      <LandingVerificacao {...conteudoLandingVerificacao} />
      <RegrasSeguranca regras={conteudoRegras} />
      <CarteiraAcesso {...conteudoSeguranca} />
      <PerguntasObjecoes {...conteudoInicio.perguntas} perguntas={perguntasResumo} />
      <ChamadaFinal />
    </>
  );
}
