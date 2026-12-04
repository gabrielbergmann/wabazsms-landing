import { describe, expect, it } from 'vitest';
import { conferirPagina, conferirTexto } from './conferencia.ts';

const base = 'https://sms.cronn.dev';
const paginaBoa = `<html><head><title>Níveis | WabazSMS</title><meta name="description" content="Compare."/>
<link rel="canonical" href="https://sms.cronn.dev/niveis"/></head><body><h1 class="x">Níveis</h1></body></html>`;

describe('conferirPagina', () => {
  it('aceita página completa', () => {
    expect(conferirPagina('/niveis', paginaBoa, base)).toEqual([]);
  });

  it('acusa título, descrição e canônica ausentes', () => {
    const problemas = conferirPagina('/x', '<html><body><h1>X</h1></body></html>', base);
    expect(problemas).toEqual([
      '/x: sem <title>',
      '/x: sem meta description',
      '/x: sem URL canônica',
    ]);
  });

  it('acusa canônica de outro domínio, h1 repetido e marcador pendente', () => {
    const html = paginaBoa
      .replace('https://sms.cronn.dev/niveis', 'https://teste.dev/niveis')
      .replace('</body>', '<h1>Outro</h1>[NECESSITA CLARIFICAÇÃO: x]</body>');
    expect(conferirPagina('/niveis', html, base)).toEqual([
      '/niveis: canônica fora de https://sms.cronn.dev: https://teste.dev/niveis',
      '/niveis: 2 elementos <h1>',
      '/niveis: contém "NECESSITA CLARIFICAÇÃO"',
    ]);
  });
});

describe('conferirTexto', () => {
  it('acusa atributo style (bloqueado pela CSP)', () => {
    const html = paginaBoa.replace('<h1 class="x">', '<h1 style="color:red">');
    expect(conferirPagina('/niveis', html, base)).toEqual(['/niveis: contém atributo style']);
  });

  it('acusa texto esperado ausente', () => {
    expect(conferirTexto('robots.txt', 'User-agent: *', 'Sitemap: ')).toEqual([
      'robots.txt: não contém "Sitemap: "',
    ]);
    expect(conferirTexto('robots.txt', 'Sitemap: x', 'Sitemap: ')).toEqual([]);
  });
});
