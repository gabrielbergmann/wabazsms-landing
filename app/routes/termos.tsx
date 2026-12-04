import type { Route } from './+types/termos';
import { DocumentoLegal } from '~/componentes/secoes/documento-legal';
import { conteudoTermos } from '~/conteudo/termos';
import { dadosEstruturadosBase } from '~/seo/dados-estruturados';
import { montarMeta } from '~/seo/metadados';

export const meta: Route.MetaFunction = () => [
  ...montarMeta(conteudoTermos.seo),
  ...dadosEstruturadosBase(),
];

export default function PaginaTermos() {
  return <DocumentoLegal documento={conteudoTermos} />;
}
