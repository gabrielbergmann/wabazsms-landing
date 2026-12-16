import { describe, expect, it } from 'vitest';
import { lerPoliticaCsp, resolverCaminho } from './previa-como-nginx.ts';

const arquivos = new Set(['/index.html', '/precos/index.html', '/404/index.html', '/robots.txt']);
const ehArquivo = (caminho: string) => arquivos.has(caminho);

describe('resolverCaminho', () => {
  it.each([
    ['/', '/index.html'],
    ['/precos', '/precos/index.html'],
    ['/precos/', '/precos/index.html'],
    ['/robots.txt', '/robots.txt'],
  ])('%s serve %s', (caminho, url) => {
    expect(resolverCaminho(caminho, ehArquivo)).toEqual({ url, status: 200 });
  });

  it.each(['/niveis', '/niveis/'])('%s redireciona para /precos, como o nginx', (caminho) => {
    expect(resolverCaminho(caminho, ehArquivo)).toEqual({ url: '/precos', status: 301 });
  });

  it.each(['/nao-existe', '/__spa-fallback.html'])(
    '%s responde 404 com a página 404',
    (caminho) => {
      expect(resolverCaminho(caminho, ehArquivo)).toEqual({ url: '/404/index.html', status: 404 });
    },
  );
});

describe('lerPoliticaCsp', () => {
  it('extrai a política do csp.conf', () => {
    const conf = `# gerado\nadd_header Content-Security-Policy "default-src 'self'" always;\n`;
    expect(lerPoliticaCsp(conf)).toBe("default-src 'self'");
    expect(lerPoliticaCsp('# vazio')).toBeNull();
  });
});
