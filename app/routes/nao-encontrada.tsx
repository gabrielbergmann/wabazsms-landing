import type { Route } from './+types/nao-encontrada';
import { PaginaErro } from '~/componentes/secoes/pagina-erro';
import { conteudoNaoEncontrada } from '~/conteudo/nao-encontrada';
import { montarMeta } from '~/seo/metadados';

// Pré-renderizada em /404; o nginx a devolve com status 404 (spec 001, ADR-006).
export const meta: Route.MetaFunction = () => montarMeta(conteudoNaoEncontrada.seo);

export default function PaginaNaoEncontrada() {
  return <PaginaErro tipo="nao-encontrada" />;
}
