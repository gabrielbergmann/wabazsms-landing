import { describe, expect, it } from 'vitest';
import { avancarDemo, ESTADO_INICIAL, formatarRelogio, janelaRestante } from './use-ciclo-demo';

describe('ciclo da demonstração', () => {
  it('conta a janela do número até o código e congela depois', () => {
    expect(janelaRestante({ indice: 0, segundo: 1 }, 1200)).toBe(1200);
    expect(janelaRestante({ indice: 1, segundo: 1 }, 1200)).toBe(1199);
    expect(janelaRestante({ indice: 2, segundo: 3 }, 1200)).toBe(1195);
    expect(janelaRestante({ indice: 3, segundo: 1 }, 1200)).toBe(1194);
    expect(janelaRestante({ indice: 4, segundo: 2 }, 1200)).toBe(1194);
  });

  it('acelera a espera pelo SMS com a escala, para bater com a linha do tempo', () => {
    expect(janelaRestante({ indice: 2, segundo: 0 }, 1200, 37.5)).toBe(1198);
    expect(janelaRestante({ indice: 2, segundo: 2 }, 1200, 37.5)).toBe(1123);
    expect(janelaRestante({ indice: 4, segundo: 0 }, 1200, 37.5)).toBe(1048);
  });

  it('avança segundo a segundo e troca de etapa no fim', () => {
    const umSegundo = avancarDemo(ESTADO_INICIAL);
    expect(umSegundo).toEqual({ indice: 0, segundo: 1 });
    expect(avancarDemo(umSegundo)).toEqual({ indice: 1, segundo: 0 });
  });

  it('formata minutos e segundos com dois dígitos', () => {
    expect(formatarRelogio(1194)).toBe('19:54');
    expect(formatarRelogio(65)).toBe('01:05');
  });
});
