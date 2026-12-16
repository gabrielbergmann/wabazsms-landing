// Eventos de conversão do site (RF-SITE-03). Nunca enviar dado pessoal.

import { gtmCarregado } from './carregar-gtm';

export type LocalCriarConta =
  | 'cabecalho'
  | 'menu_movel'
  | 'hero'
  | 'precos'
  | 'pagina_precos'
  | 'indicacao'
  | 'como_funciona'
  | 'chamada_final'
  | 'rodape';

export type LocalEntrar = 'cabecalho' | 'menu_movel' | 'chamada_final' | 'rodape';

interface EventosSite {
  clique_criar_conta: { local: LocalCriarConta };
  clique_entrar: { local: LocalEntrar };
}

/**
 * Registra o evento só depois do aceite (com a Google tag ou o GTM carregados). Com o GTM, o
 * evento vai para o dataLayer como `{ event, ...parametros }`, para servir de acionador no
 * contêiner; sem ele, vai direto para o GA4 pela Google tag.
 */
export function registrarEvento<Nome extends keyof EventosSite>(
  nome: Nome,
  parametros: EventosSite[Nome],
): void {
  if (typeof window.gtag !== 'function') return;
  if (gtmCarregado()) {
    window.dataLayer?.push({ event: nome, ...parametros });
    return;
  }
  window.gtag('event', nome, parametros);
}
