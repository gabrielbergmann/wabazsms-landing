import type { CaminhoPublicado } from '~/seo/rotas';

export interface SeoPagina {
  titulo: string;
  descricao: string;
  caminho: CaminhoPublicado | '/404';
  indexar?: boolean;
  /** Imagem social da página (1200×630); sem ela, vale a padrão. */
  imagem?: string;
  /** Nome curto da página na trilha de navegação (BreadcrumbList); a Início não tem. */
  trilha?: string;
}

export type IdOpcaoDdd = 'aleatorio' | 'fixo';

export interface CabecalhoDePagina {
  sobretitulo: string;
  titulo: string;
  destaque?: string;
  introducao: string;
}

export interface Pergunta {
  id: string;
  pergunta: string;
  resposta: string;
}

export interface GrupoPerguntas {
  titulo: string;
  perguntas: readonly Pergunta[];
}

export interface SecaoDocumento {
  titulo: string;
  paragrafos?: readonly string[];
  itens?: readonly string[];
}

export interface DocumentoLegal {
  seo: SeoPagina;
  titulo: string;
  versao: string;
  introducao: string;
  secoes: readonly SecaoDocumento[];
}
