import { describe, expect, it } from 'vitest';
import { atrasoRevelar } from './revelar';

describe('atrasoRevelar', () => {
  it('escalona de 100 em 100 ms e limita nos extremos', () => {
    expect(atrasoRevelar(0)).toBe('');
    expect(atrasoRevelar(2)).toBe('delay-200');
    expect(atrasoRevelar(9)).toBe('delay-500');
    expect(atrasoRevelar(-1)).toBe('');
  });
});
