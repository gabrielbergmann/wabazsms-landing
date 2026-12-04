import { describe, expect, it } from 'vitest';
import { formatarDinheiro } from './dinheiro';

const semEspacoEspecial = (texto: string) => texto.replace(/\s/g, ' ');

describe('formatarDinheiro', () => {
  it('formata centavos em reais', () => {
    expect(semEspacoEspecial(formatarDinheiro(1500))).toBe('R$ 15,00');
    expect(semEspacoEspecial(formatarDinheiro(200000))).toBe('R$ 2.000,00');
    expect(semEspacoEspecial(formatarDinheiro(0))).toBe('R$ 0,00');
  });

  it('recusa valor que não é inteiro', () => {
    expect(() => formatarDinheiro(15.5)).toThrow(/inteiro/);
  });
});
