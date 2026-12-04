import type { Route } from './+types/como-funciona';
import { AtivacaoWaba } from '~/componentes/secoes/ativacao-waba';
import { CabecalhoPagina } from '~/componentes/secoes/cabecalho-pagina';
import { Carteira } from '~/componentes/secoes/carteira';
import { ChamadaFinal } from '~/componentes/secoes/chamada-final';
import { EquipeApi } from '~/componentes/secoes/equipe-api';
import { GestaoBms } from '~/componentes/secoes/gestao-bms';
import { LandingVerificacao } from '~/componentes/secoes/landing-verificacao';
import { LinhaDoTempo } from '~/componentes/secoes/linha-do-tempo';
import { Passos } from '~/componentes/secoes/passos';
import { RegrasSeguranca } from '~/componentes/secoes/regras-seguranca';
import { conteudoComoFunciona as conteudo } from '~/conteudo/como-funciona';
import {
  conteudoAtivacaoWaba,
  conteudoGestaoBms,
  conteudoLandingVerificacao,
  conteudoPassos,
  conteudoRegras,
} from '~/conteudo/produto';
import { dadosEstruturadosBase } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudo.seo),
  ...dadosEstruturadosBase(),
];

export default function PaginaComoFunciona() {
  return (
    <>
      <CabecalhoPagina {...conteudo.cabecalho} />
      <Passos {...conteudoPassos} sobretitulo={conteudo.sobretituloPassos} />
      <LinhaDoTempo {...conteudo.linhaDoTempo} />
      <Carteira {...conteudo.carteira} />
      <GestaoBms {...conteudoGestaoBms} />
      <AtivacaoWaba {...conteudoAtivacaoWaba} />
      <LandingVerificacao {...conteudoLandingVerificacao} />
      <EquipeApi {...conteudo.equipe} />
      <RegrasSeguranca regras={conteudoRegras} />
      <ChamadaFinal />
    </>
  );
}
