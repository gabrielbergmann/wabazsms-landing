// Módulo puro (sem import): também é usado pelo script de pós-build em Node.

// Padrões da DP-06 do PRD do produto; trocáveis por variável de build.
export const URL_SITE_PADRAO = 'https://sms.cronn.dev';
export const URL_APP_PADRAO = 'https://app.sms.cronn.dev';

// Contêiner do Google Tag Manager do site; trocável por VITE_GTM_ID.
export const ID_GTM_PADRAO = 'GTM-53N8RRR9';

const FORMATO_ID_GA4 = /^G-[A-Z0-9]{4,}$/;
const FORMATO_ID_GTM = /^GTM-[A-Z0-9]{4,}$/;

export interface Configuracao {
  urlSite: string;
  urlApp: string;
  idGa4: string | null;
  idGtm: string | null;
}

export interface VariaveisDeBuild {
  VITE_SITE_URL?: string | undefined;
  VITE_APP_URL?: string | undefined;
  VITE_GA4_ID?: string | undefined;
  VITE_GTM_ID?: string | undefined;
}

function lerUrl(nome: string, valor: string | undefined, padrao: string): string {
  const bruto = valor?.trim() ? valor.trim() : padrao;
  let url: URL;
  try {
    url = new URL(bruto);
  } catch (erro) {
    throw new Error(`${nome} inválida: "${bruto}". Use uma URL absoluta, como ${padrao}.`, {
      cause: erro,
    });
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`${nome} deve usar http ou https: "${bruto}".`);
  }
  return url.origin + url.pathname.replace(/\/+$/, '');
}

function lerIdGa4(valor: string | undefined): string | null {
  const id = valor?.trim() ?? '';
  return FORMATO_ID_GA4.test(id) ? id : null;
}

/** Vazio usa o contêiner padrão; valor fora do formato GTM-XXXX desliga o GTM. */
function lerIdGtm(valor: string | undefined): string | null {
  const id = valor?.trim() ? valor.trim() : ID_GTM_PADRAO;
  return FORMATO_ID_GTM.test(id) ? id : null;
}

export function lerConfiguracao(variaveis: VariaveisDeBuild): Configuracao {
  return {
    urlSite: lerUrl('VITE_SITE_URL', variaveis.VITE_SITE_URL, URL_SITE_PADRAO),
    urlApp: lerUrl('VITE_APP_URL', variaveis.VITE_APP_URL, URL_APP_PADRAO),
    idGa4: lerIdGa4(variaveis.VITE_GA4_ID),
    idGtm: lerIdGtm(variaveis.VITE_GTM_ID),
  };
}
