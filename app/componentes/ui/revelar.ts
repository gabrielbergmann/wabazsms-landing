// Atrasos escalonados do revelar ao rolar (spec 002, ADR-004 e ADR-008): classes inteiras,
// nada de estilo inline (a CSP bloqueia atributo style).
const ATRASOS = ['', 'delay-100', 'delay-200', 'delay-300', 'delay-400', 'delay-500'] as const;

/** Classe de atraso para o enésimo item de uma lista (limitada ao último degrau). */
export function atrasoRevelar(indice: number): string {
  return ATRASOS[Math.min(Math.max(indice, 0), ATRASOS.length - 1)] ?? '';
}
