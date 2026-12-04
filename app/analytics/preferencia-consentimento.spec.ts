import { beforeEach, describe, expect, it } from 'vitest';
import {
  CHAVE_CONSENTIMENTO,
  VERSAO_CONSENTIMENTO,
  calcularVencimento,
  gravarPreferencia,
  lerPreferencia,
} from './preferencia-consentimento';

const agora = new Date('2026-12-03T12:00:00.000Z');

describe('preferência de consentimento', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('sem escolha gravada devolve null', () => {
    expect(lerPreferencia(localStorage, agora)).toBeNull();
  });

  it('grava e lê a escolha com versão e data', () => {
    gravarPreferencia(localStorage, true, agora);
    expect(lerPreferencia(localStorage, agora)).toEqual({
      medicao: true,
      versao: VERSAO_CONSENTIMENTO,
      data: '2026-12-03T12:00:00.000Z',
    });
  });

  it('vale por 6 meses (DP-24)', () => {
    gravarPreferencia(localStorage, false, agora);
    expect(lerPreferencia(localStorage, new Date('2027-06-03T11:59:59.000Z'))).not.toBeNull();
    expect(lerPreferencia(localStorage, new Date('2027-06-03T12:00:00.000Z'))).toBeNull();
    expect(calcularVencimento(agora).toISOString()).toBe('2027-06-03T12:00:00.000Z');
  });

  it('ignora escolha de outra versão do texto', () => {
    localStorage.setItem(
      CHAVE_CONSENTIMENTO,
      JSON.stringify({ medicao: true, versao: '2020-01-01', data: agora.toISOString() }),
    );
    expect(lerPreferencia(localStorage, agora)).toBeNull();
  });

  it('ignora valor corrompido ou com formato inválido', () => {
    localStorage.setItem(CHAVE_CONSENTIMENTO, '{nao é json');
    expect(lerPreferencia(localStorage, agora)).toBeNull();
    localStorage.setItem(CHAVE_CONSENTIMENTO, JSON.stringify({ medicao: 'sim' }));
    expect(lerPreferencia(localStorage, agora)).toBeNull();
    localStorage.setItem(CHAVE_CONSENTIMENTO, 'null');
    expect(lerPreferencia(localStorage, agora)).toBeNull();
    localStorage.setItem(
      CHAVE_CONSENTIMENTO,
      JSON.stringify({ medicao: true, versao: VERSAO_CONSENTIMENTO, data: 'ontem' }),
    );
    expect(lerPreferencia(localStorage, agora)).toBeNull();
  });
});
