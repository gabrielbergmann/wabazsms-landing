import { lerConfiguracao } from './ler-configuracao';

// Único ponto que lê import.meta.env (skill vite).
export const configuracao = lerConfiguracao({
  VITE_SITE_URL: import.meta.env.VITE_SITE_URL,
  VITE_APP_URL: import.meta.env.VITE_APP_URL,
  VITE_GA4_ID: import.meta.env.VITE_GA4_ID,
  VITE_GTM_ID: import.meta.env.VITE_GTM_ID,
});
