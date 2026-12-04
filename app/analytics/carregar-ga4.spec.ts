import { afterEach, describe, expect, it } from 'vitest';
import { ID_SCRIPT_GA4, apagarCookiesGa4, carregarGa4, revogarGa4 } from './carregar-ga4';

const ehListaDeArgumentos = (valor: unknown): valor is ArrayLike<unknown> =>
  typeof valor === 'object' && valor !== null && 'length' in valor;

function comandos(): unknown[][] {
  return (window.dataLayer ?? []).filter(ehListaDeArgumentos).map((item) => Array.from(item));
}

afterEach(() => {
  document.getElementById(ID_SCRIPT_GA4)?.remove();
  delete window.dataLayer;
  delete window.gtag;
  document.cookie = '_ga=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
});

describe('carregarGa4', () => {
  it('define o padrão negado antes de liberar a medição e insere o script uma vez', () => {
    carregarGa4('G-TESTE1234');
    carregarGa4('G-TESTE1234');

    const scripts = document.querySelectorAll(`script#${ID_SCRIPT_GA4}`);
    expect(scripts).toHaveLength(1);
    expect(scripts[0]?.getAttribute('src')).toBe(
      'https://www.googletagmanager.com/gtag/js?id=G-TESTE1234',
    );

    const lista = comandos();
    expect(lista[0]).toEqual([
      'consent',
      'default',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      },
    ]);
    expect(lista[1]).toEqual(['consent', 'update', { analytics_storage: 'granted' }]);
    expect(lista[2]?.[0]).toBe('js');
    expect(lista[3]).toEqual(['config', 'G-TESTE1234']);
  });
});

describe('revogarGa4', () => {
  it('atualiza para negado, remove o gtag e apaga os cookies _ga', () => {
    carregarGa4('G-TESTE1234');
    document.cookie = '_ga=GA1.1.123; path=/';
    document.cookie = 'outro=1; path=/';

    revogarGa4();

    expect(comandos().at(-1)).toEqual(['consent', 'update', { analytics_storage: 'denied' }]);
    expect(window.gtag).toBeUndefined();
    expect(document.cookie).not.toContain('_ga=');
    expect(document.cookie).toContain('outro=1');
    document.cookie = 'outro=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  });

  it('sem gtag carregado só apaga os cookies', () => {
    document.cookie = '_ga_ABC=GS1.1; path=/';
    expect(() => {
      revogarGa4();
    }).not.toThrow();
    apagarCookiesGa4();
    expect(document.cookie).not.toContain('_ga_ABC');
  });

  it('aceite depois de recusa na mesma visita só libera a medição de novo', () => {
    carregarGa4('G-TESTE1234');
    revogarGa4();
    carregarGa4('G-TESTE1234');
    expect(document.querySelectorAll(`script#${ID_SCRIPT_GA4}`)).toHaveLength(1);
    expect(comandos().at(-1)).toEqual(['consent', 'update', { analytics_storage: 'granted' }]);
    expect(typeof window.gtag).toBe('function');
  });
});
