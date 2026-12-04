// Leitura das marcações de promessa (spec 002, ADR-001): usada pelo teste de conteúdo para
// manter o código e o CONTEUDO-A-REVISAR.md com os mesmos identificadores.

const MARCACAO_NO_CODIGO = /\/\/\s*REVISAR ANTES DE PUBLICAR:\s*(P\d{2,})\b/g;
const LINHA_DA_LISTA = /^\|\s*(P\d{2,})\s*\|/gm;

/** Identificadores `Pnn` dos comentários "REVISAR ANTES DE PUBLICAR" no código. */
export function extrairIdsMarcados(codigo: string): Set<string> {
  return new Set([...codigo.matchAll(MARCACAO_NO_CODIGO)].map((achado) => achado[1] ?? ''));
}

/** Identificadores `Pnn` da primeira coluna das tabelas do CONTEUDO-A-REVISAR.md. */
export function extrairIdsListados(markdown: string): Set<string> {
  return new Set([...markdown.matchAll(LINHA_DA_LISTA)].map((achado) => achado[1] ?? ''));
}
