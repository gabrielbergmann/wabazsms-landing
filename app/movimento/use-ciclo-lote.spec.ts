import { describe, expect, it } from 'vitest';
import { avancarLote, fimDoLote, statusDaLinha } from './use-ciclo-lote';

const linha = { inicio: 2, espera: 3 };

describe('ciclo da compra em lote', () => {
  it('passa por todas as etapas até conectar o número', () => {
    const status = [2, 3, 6, 7, 9].map((tique) => statusDaLinha(tique, linha));
    expect(status).toEqual(['buscando', 'aguardando', 'codigo', 'ativando', 'conectado']);
  });

  it('linha sem código termina com a reserva devolvida', () => {
    expect(statusDaLinha(10, { ...linha, semCodigo: true })).toBe('devolvido');
  });

  it('o fim do lote é o da linha mais lenta, e o ciclo recomeça depois da pausa', () => {
    const ritmos = [linha, { inicio: 0, espera: 8, semCodigo: true }];
    expect(fimDoLote(ritmos)).toBe(9);
    expect(avancarLote(4, ritmos)).toBe(5);
    expect(avancarLote(15, ritmos)).toBe(0);
  });
});
