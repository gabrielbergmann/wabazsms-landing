// Google Tag Manager carregado só depois do aceite, com o mesmo Consent Mode v2 básico do GA4:
// sinais de anúncio negados e só a medição liberada. As tags do contêiner herdam esse estado.

import { definirGtag } from './carregar-ga4';

export const ID_SCRIPT_GTM = 'gtm';
export const ORIGEM_GTM = 'https://www.googletagmanager.com/gtm.js';

export function gtmCarregado(): boolean {
  return document.getElementById(ID_SCRIPT_GTM) !== null;
}

/** Injeta o contêiner do GTM uma única vez, depois de definir o consentimento. */
export function carregarGtm(idConteiner: string): void {
  const gtag = definirGtag();
  if (gtmCarregado()) {
    // Aceite de novo na mesma visita, depois de uma recusa: só libera a medição outra vez.
    gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  window.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.id = ID_SCRIPT_GTM;
  script.async = true;
  script.src = `${ORIGEM_GTM}?id=${encodeURIComponent(idConteiner)}`;
  document.head.appendChild(script);
}
