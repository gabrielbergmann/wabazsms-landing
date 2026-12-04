import type { Route } from './+types/privacidade';
import { DocumentoLegal } from '~/componentes/secoes/documento-legal';
import { conteudoPrivacidade } from '~/conteudo/privacidade';
import { dadosEstruturadosBase } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudoPrivacidade.seo),
  ...dadosEstruturadosBase(),
];

export default function PaginaPrivacidade() {
  return <DocumentoLegal documento={conteudoPrivacidade} />;
}
