import {
  gravarPreferencia,
  lerPreferencia,
  type PreferenciaConsentimento,
} from './preferencia-consentimento';

// Estado da escolha no navegador, lido por useSyncExternalStore (sem divergência na hidratação:
// no HTML pré-renderizado a escolha é "desconhecida").

/** undefined = ainda não lida; null = sem escolha válida. */
let preferenciaAtual: PreferenciaConsentimento | null | undefined;
const ouvintes = new Set<() => void>();

export function assinarConsentimento(ouvinte: () => void): () => void {
  ouvintes.add(ouvinte);
  return () => ouvintes.delete(ouvinte);
}

export function obterPreferenciaNoNavegador(): PreferenciaConsentimento | null {
  if (preferenciaAtual === undefined) {
    preferenciaAtual = lerPreferencia(window.localStorage);
  }
  return preferenciaAtual;
}

// No pré-render a escolha ainda é desconhecida: o banner só decide no navegador.
export function obterPreferenciaNoServidor(): PreferenciaConsentimento | null | undefined {
  return undefined;
}

export function registrarEscolha(medicao: boolean): PreferenciaConsentimento {
  const preferencia = gravarPreferencia(window.localStorage, medicao);
  preferenciaAtual = preferencia;
  for (const ouvinte of ouvintes) ouvinte();
  return preferencia;
}

/** Só para testes: esquece a leitura em memória. */
export function reiniciarLojaConsentimento(): void {
  preferenciaAtual = undefined;
  ouvintes.clear();
}
