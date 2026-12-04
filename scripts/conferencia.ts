// Conferência do HTML gerado (spec 001, ADR-009): o build falha se uma página sair incompleta.

const MARCADOR_PENDENTE = 'NECESSITA CLARIFICAÇÃO';

export function conferirPagina(caminho: string, html: string, urlBase: string): string[] {
  const problemas: string[] = [];
  const titulo = /<title>([^<]+)<\/title>/.exec(html);
  if (!titulo?.[1]?.trim()) problemas.push(`${caminho}: sem <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) {
    problemas.push(`${caminho}: sem meta description`);
  }
  const canonica = /<link rel="canonical" href="([^"]+)"/.exec(html);
  if (!canonica?.[1]) {
    problemas.push(`${caminho}: sem URL canônica`);
  } else if (!canonica[1].startsWith(`${urlBase}/`)) {
    problemas.push(`${caminho}: canônica fora de ${urlBase}: ${canonica[1]}`);
  }
  const quantidadeH1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (quantidadeH1 !== 1) problemas.push(`${caminho}: ${String(quantidadeH1)} elementos <h1>`);
  if (html.includes(MARCADOR_PENDENTE)) problemas.push(`${caminho}: contém "${MARCADOR_PENDENTE}"`);
  // A CSP tem style-src 'self': atributo style no HTML seria bloqueado (spec 002, ADR-008).
  if (/<[a-z][^>]*\sstyle\s*=/i.test(html)) problemas.push(`${caminho}: contém atributo style`);
  return problemas;
}

export function conferirTexto(nome: string, texto: string, esperado: string): string[] {
  return texto.includes(esperado) ? [] : [`${nome}: não contém "${esperado}"`];
}
