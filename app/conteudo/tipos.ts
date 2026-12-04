import type { CaminhoPublicado } from '~/seo/rotas';

export interface SeoPagina {
  titulo: string;
  descricao: string;
  caminho: CaminhoPublicado | '/404';
  indexar?: boolean;
}

export type IdNivel = 'bronze' | 'silver' | 'gold';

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
  aviso: string;
  versao: string;
  introducao: string;
  secoes: readonly SecaoDocumento[];
}
