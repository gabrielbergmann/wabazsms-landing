import { createContext, useContext } from 'react';

export interface ValorContextoConsentimento {
  /** Há medição configurada (VITE_GA4_ID ou VITE_GTM_ID) e, portanto, escolha a fazer. */
  disponivel: boolean;
  abrirPreferencias: () => void;
}

export const ContextoConsentimento = createContext<ValorContextoConsentimento>({
  disponivel: false,
  abrirPreferencias: () => undefined,
});

export function useConsentimento(): ValorContextoConsentimento {
  return useContext(ContextoConsentimento);
}
