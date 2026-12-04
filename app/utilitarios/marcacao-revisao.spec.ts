import { describe, expect, it } from 'vitest';
import { extrairIdsListados, extrairIdsMarcados } from './marcacao-revisao';

describe('marcação de promessas', () => {
  it('lê os identificadores dos comentários do código', () => {
    const codigo = [
      '// REVISAR ANTES DE PUBLICAR: P01 — motivo',
      "const a = 'x';",
      '  // REVISAR ANTES DE PUBLICAR: P12 — outro motivo',
      '// REVISAR ANTES DE PUBLICAR: P01 — repetido',
      '// comentário comum P99',
    ].join('\n');
    expect([...extrairIdsMarcados(codigo)]).toEqual(['P01', 'P12']);
  });

  it('lê os identificadores da primeira coluna da tabela', () => {
    const markdown = [
      '| ID | Texto |',
      '|---|---|',
      '| P01 | a |',
      '| P12 | b |',
      'P03 solto',
    ].join('\n');
    expect([...extrairIdsListados(markdown)]).toEqual(['P01', 'P12']);
  });
});
