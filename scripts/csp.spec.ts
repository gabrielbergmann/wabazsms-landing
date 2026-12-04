import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { calcularHash, extrairScriptsInline, montarConfNginx, montarCsp } from './csp.ts';

const html = `<!DOCTYPE html><html><head>
<script type="application/ld+json">{"@type":"Organization"}</script>
<script src="/assets/a.js"></script>
<script type="module" async="">import "/assets/b.js";</script>
</head><body><script>window.x = 1;</script><script id="_R_">$RC("B:1")</script></body></html>`;

describe('CSP', () => {
  it('extrai só scripts inline executáveis', () => {
    expect(extrairScriptsInline(html)).toEqual([
      'import "/assets/b.js";',
      'window.x = 1;',
      '$RC("B:1")',
    ]);
  });

  it('calcula o hash SHA-256 em base64 no formato da CSP', () => {
    const esperado = createHash('sha256').update('window.x = 1;').digest('base64');
    expect(calcularHash('window.x = 1;')).toBe(`'sha256-${esperado}'`);
  });

  it('monta a política estrita sem unsafe-inline e sem origens do Google', () => {
    const csp = montarCsp(["'sha256-b'", "'sha256-a'", "'sha256-a'"], false);
    expect(csp).toContain("script-src 'self' 'sha256-a' 'sha256-b';");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toContain('unsafe-inline');
    expect(csp).not.toContain('google');
  });

  it('libera as origens do GA4 quando há ID de medição', () => {
    const csp = montarCsp([], true);
    expect(csp).toContain("script-src 'self' https://*.googletagmanager.com;");
    expect(csp).toContain("connect-src 'self' https://*.google-analytics.com");
    expect(csp).toContain('https://*.analytics.google.com');
    expect(csp).toContain("img-src 'self' data: https://*.google-analytics.com");
  });

  it('gera a linha do nginx e recusa aspas duplas', () => {
    expect(montarConfNginx("default-src 'self'")).toContain(
      `add_header Content-Security-Policy "default-src 'self'" always;`,
    );
    expect(() => montarConfNginx('a"b')).toThrow(/aspas/);
  });
});
