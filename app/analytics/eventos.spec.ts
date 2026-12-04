import { afterEach, describe, expect, it, vi } from 'vitest';
import { registrarEvento } from './eventos';

afterEach(() => {
  delete window.gtag;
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
});
