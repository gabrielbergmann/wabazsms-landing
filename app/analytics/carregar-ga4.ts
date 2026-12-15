// Google tag carregada só depois do aceite: Consent Mode v2 no modo básico (spec 001, ADR-003).

export const ID_SCRIPT_GA4 = 'ga4';
export const ORIGEM_GOOGLE_TAG = 'https://www.googletagmanager.com/gtag/js';

export function definirGtag(): (...comando: ComandoGtag) => void {
  const dataLayer: unknown[] = window.dataLayer ?? [];
  window.dataLayer = dataLayer;
  // A Google tag lê o objeto `arguments` empilhado no dataLayer (forma do trecho oficial).
  function gtag(..._comando: ComandoGtag): void {
    // eslint-disable-next-line prefer-rest-params -- a Google tag exige o objeto arguments
    dataLayer.push(arguments);
  }
  window.gtag = gtag;
  return gtag;
}

/** Injeta a Google tag uma única vez, com sinais de anúncio negados e medição liberada. */
export function carregarGa4(idMedicao: string): void {
  const jaCarregado = document.getElementById(ID_SCRIPT_GA4) !== null;
  const gtag = definirGtag();
  if (jaCarregado) {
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
  gtag('js', new Date());
  gtag('config', idMedicao);

  const script = document.createElement('script');
  script.id = ID_SCRIPT_GA4;
  script.async = true;
  script.src = `${ORIGEM_GOOGLE_TAG}?id=${encodeURIComponent(idMedicao)}`;
  document.head.appendChild(script);
}

function dominiosDoCookie(hostname: string): string[] {
  const partes = hostname.split('.');
  const dominios: string[] = [];
  for (let indice = 0; indice < partes.length - 1; indice += 1) {
    dominios.push(partes.slice(indice).join('.'));
  }
  return dominios;
}

/** Apaga os cookies do Google Analytics (_ga e _ga_*) do domínio atual e dos domínios pai. */
export function apagarCookiesGa4(): void {
  const nomes = document.cookie
    .split(';')
    .map((par) => par.split('=')[0]?.trim() ?? '')
    .filter((nome) => nome === '_ga' || nome.startsWith('_ga_'));
  const expirado = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  for (const nome of nomes) {
    document.cookie = `${nome}=; ${expirado}`;
    for (const dominio of dominiosDoCookie(window.location.hostname)) {
      document.cookie = `${nome}=; ${expirado}; domain=.${dominio}`;
    }
  }
}

/** Revoga a medição: avisa a tag ou o GTM (se carregados) e apaga os cookies de medição. */
export function revogarGa4(): void {
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  // Sem gtag, registrarEvento não envia mais nada nesta visita.
  delete window.gtag;
  apagarCookiesGa4();
}
