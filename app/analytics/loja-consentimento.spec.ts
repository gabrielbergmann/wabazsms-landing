import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  assinarConsentimento,
  obterPreferenciaNoNavegador,
  obterPreferenciaNoServidor,
  registrarEscolha,
  reiniciarLojaConsentimento,
} from './loja-consentimento';

afterEach(() => {
  reiniciarLojaConsentimento();
});

describe('loja de consentimento', () => {
  it('no servidor a escolha é desconhecida', () => {
    expect(obterPreferenciaNoServidor()).toBeUndefined();
  });

  it('lê do localStorage uma vez e avisa quem assina quando a escolha muda', () => {
    expect(obterPreferenciaNoNavegador()).toBeNull();
    const ouvinte = vi.fn();
    const cancelar = assinarConsentimento(ouvinte);

    registrarEscolha(true);

    expect(ouvinte).toHaveBeenCalledTimes(1);
    expect(obterPreferenciaNoNavegador()?.medicao).toBe(true);
    cancelar();
    registrarEscolha(false);
    expect(ouvinte).toHaveBeenCalledTimes(1);
  });
});
