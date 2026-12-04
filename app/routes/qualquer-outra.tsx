import type { Route } from './+types/qualquer-outra';
import { PaginaErro } from '~/componentes/secoes/pagina-erro';
import { conteudoNaoEncontrada } from '~/conteudo/nao-encontrada';
import { montarMeta } from '~/seo/metadados';

// Caminho desconhecido durante a navegação no cliente.
export const meta: Route.MetaFunction = () => montarMeta(conteudoNaoEncontrada.seo);

export default function PaginaQualquerOutra() {
  return <PaginaErro tipo="nao-encontrada" />;
}
