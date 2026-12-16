// `pnpm preview` com o mesmo roteamento do docker/nginx.conf: /precos -> /precos/index.html,
// /niveis -> 301 para /precos,
// 404 real com a página /404 e a CSP gerada no pós-build. Sem isto, o vite preview devolve o
// index.html da raiz para qualquer caminho e a prévia não mostra o que a produção mostra.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

export interface Resolucao {
  url: string;
  status: 200 | 301 | 404;
}

/** Os mesmos `return 301` do docker/nginx.conf. */
const REDIRECIONAMENTOS: Readonly<Record<string, string>> = {
  '/niveis': '/precos',
  '/niveis/': '/precos',
};

const PAGINA_NAO_ENCONTRADA = '/404/index.html';

/** Decide o arquivo servido, como o `try_files $uri $uri/index.html =404` do nginx. */
export function resolverCaminho(
  caminho: string,
  ehArquivo: (relativo: string) => boolean,
): Resolucao {
  const destino = REDIRECIONAMENTOS[caminho];
  if (destino !== undefined) return { url: destino, status: 301 };
  if (caminho === '/__spa-fallback.html') return { url: PAGINA_NAO_ENCONTRADA, status: 404 };
  if (ehArquivo(caminho)) return { url: caminho, status: 200 };
  const indice = `${caminho.replace(/\/$/, '')}/index.html`;
  if (ehArquivo(indice)) return { url: indice, status: 200 };
  return { url: PAGINA_NAO_ENCONTRADA, status: 404 };
}

/** Extrai a política do `add_header Content-Security-Policy "..." always;` do csp.conf. */
export function lerPoliticaCsp(conf: string): string | null {
  return /Content-Security-Policy "([^"]+)"/.exec(conf)?.[1] ?? null;
}

export function previaComoNginx(): Plugin {
  return {
    name: 'previa-como-nginx',
    apply: 'serve',
    enforce: 'pre',
    configurePreviewServer(servidor) {
      // O pré-render do React Router usa um servidor de prévia interno: esse fica intocado.
      if (process.env.IS_RR_BUILD_REQUEST === 'yes') return;
      const raiz = servidor.config.root;
      const pastaCliente = join(raiz, 'build', 'client');
      const confCsp = join(raiz, 'build', 'nginx', 'csp.conf');
      const csp = existsSync(confCsp) ? lerPoliticaCsp(readFileSync(confCsp, 'utf8')) : null;
      const ehArquivo = (relativo: string) => {
        const completo = join(pastaCliente, relativo);
        return existsSync(completo) && statSync(completo).isFile();
      };

      servidor.middlewares.use((requisicao, resposta, proximo) => {
        const caminho = decodeURIComponent(new URL(requisicao.url ?? '/', 'http://x').pathname);
        const resolucao = resolverCaminho(caminho, ehArquivo);
        if (csp !== null) resposta.setHeader('Content-Security-Policy', csp);
        if (resolucao.status === 301) {
          resposta.statusCode = 301;
          resposta.setHeader('Location', resolucao.url);
          resposta.end();
          return;
        }
        if (resolucao.status === 404) {
          // O servidor estático do Vite sempre responde 200: a 404 é enviada aqui.
          resposta.statusCode = 404;
          resposta.setHeader('Content-Type', 'text/html; charset=utf-8');
          resposta.end(readFileSync(join(pastaCliente, resolucao.url)));
          return;
        }
        requisicao.url = resolucao.url;
        proximo();
      });
    },
  };
}
