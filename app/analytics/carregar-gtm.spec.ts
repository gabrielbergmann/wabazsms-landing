import { afterEach, describe, expect, it } from 'vitest';
import { carregarGtm, ID_SCRIPT_GTM } from './carregar-gtm';

afterEach(() => {
  document.getElementById(ID_SCRIPT_GTM)?.remove();
  delete window.gtag;
  delete window.dataLayer;
});

describe('carregarGtm', () => {
  it('define o consentimento antes do contêiner e injeta o script uma vez', () => {
    carregarGtm('GTM-53N8RRR9');
    carregarGtm('GTM-53N8RRR9');
    const scripts = document.querySelectorAll(`script#${ID_SCRIPT_GTM}`);
    expect(scripts).toHaveLength(1);
    expect(scripts[0]?.getAttribute('src')).toBe(
      'https://www.googletagmanager.com/gtm.js?id=GTM-53N8RRR9',
    );
    const camada = (window.dataLayer ?? []).map((item) =>
      item && typeof item === 'object' && 'length' in item
        ? Array.from(item as ArrayLike<unknown>)
        : item,
    );
    expect(camada[0]).toEqual([
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      },
    ]);
    expect(camada[1]).toEqual(['consent', 'update', { analytics_storage: 'granted' }]);
    expect(camada[2]).toMatchObject({ event: 'gtm.js' });
  });
});
