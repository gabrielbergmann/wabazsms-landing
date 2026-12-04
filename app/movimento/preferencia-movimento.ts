// Preferência de redução de movimento do sistema (RF23 da spec 002).

const CONSULTA = '(prefers-reduced-motion: reduce)';

/** true quando o visitante pediu menos movimento ou quando não dá para saber (jsdom, SSR). */
export function prefereMenosMovimento(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia(CONSULTA).matches;
}

/** Avisa quando a preferência muda (para `useSyncExternalStore`). */
export function assinarPreferenciaMovimento(avisar: () => void): () => void {
  if (typeof window.matchMedia !== 'function') return () => undefined;
  const consulta = window.matchMedia(CONSULTA);
  consulta.addEventListener('change', avisar);
  return () => {
    consulta.removeEventListener('change', avisar);
  };
}
