import { describe, expect, it } from 'vitest';
import { paginasPublicadas } from './rotas';
import { gerarRobots, gerarSitemap } from './sitemap';

describe('gerarSitemap', () => {
  const xml = gerarSitemap('https://sms.cronn.dev');

  it('lista a URL absoluta de cada página publicada', () => {
    for (const pagina of paginasPublicadas) {
      const url =
        pagina.caminho === '/'
          ? 'https://sms.cronn.dev/'
          : `https://sms.cronn.dev${pagina.caminho}`;
      expect(xml).toContain(`<loc>${url}</loc><lastmod>${pagina.atualizadoEm}</lastmod>`);
    }
    expect(xml.match(/<url>/g)).toHaveLength(paginasPublicadas.length);
  });

  it('não inclui a página 404', () => {
    expect(xml).not.toContain('/404');
  });

  it('é um urlset válido do protocolo de sitemaps', () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
  });
});

describe('gerarRobots', () => {
  it('permite tudo e aponta para o sitemap absoluto', () => {
    expect(gerarRobots('https://sms.cronn.dev')).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://sms.cronn.dev/sitemap.xml\n',
    );
  });
});
