import { afterEach, describe, expect, it, vi } from 'vitest';
import { ID_SCRIPT_GTM } from './carregar-gtm';
import { registrarEvento } from './eventos';

afterEach(() => {
  delete window.gtag;
  delete window.dataLayer;
  document.getElementById(ID_SCRIPT_GTM)?.remove();
});

describe('registrarEvento', () => {
  it('não faz nada sem a Google tag (sem consentimento)', () => {
    expect(() => {
      registrarEvento('clique_criar_conta', { local: 'hero' });
    }).not.toThrow();
  });

  it('envia o evento com o local quando a Google tag existe', () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    registrarEvento('clique_entrar', { local: 'cabecalho' });
    expect(gtag).toHaveBeenCalledWith('event', 'clique_entrar', { local: 'cabecalho' });
  });

  it('com o GTM carregado, empilha o evento no dataLayer', () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    window.dataLayer = [];
    const script = document.createElement('script');
    script.id = ID_SCRIPT_GTM;
    document.head.appendChild(script);
    registrarEvento('clique_criar_conta', { local: 'hero' });
    expect(window.dataLayer).toEqual([{ event: 'clique_criar_conta', local: 'hero' }]);
    expect(gtag).not.toHaveBeenCalled();
  });
});
