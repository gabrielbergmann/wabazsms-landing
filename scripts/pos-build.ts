// Pós-build (roda em Node 26 com TypeScript nativo): confere o HTML e gera a CSP do nginx.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { loadEnv } from 'vite';
import { lerConfiguracao } from '../app/configuracao/ler-configuracao.ts';
import { caminhoNaoEncontrada, paginasPublicadas } from '../app/seo/rotas.ts';
import { conferirPagina, conferirTexto } from './conferencia.ts';
import { calcularHash, extrairScriptsInline, montarConfNginx, montarCsp } from './csp.ts';

const raiz = process.cwd();
const pastaCliente = join(raiz, 'build', 'client');
const configuracao = lerConfiguracao(loadEnv('production', raiz, 'VITE_'));

const arquivoDaPagina = (caminho: string) =>
  caminho === '/' ? join(pastaCliente, 'index.html') : join(pastaCliente, caminho, 'index.html');

function listarHtml(pasta: string): string[] {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((item) => {
    const completo = join(pasta, item.name);
    if (item.isDirectory()) return listarHtml(completo);
    return item.name.endsWith('.html') ? [completo] : [];
  });
}

const problemas: string[] = [];

for (const caminho of [
  ...paginasPublicadas.map((pagina) => pagina.caminho),
  caminhoNaoEncontrada,
]) {
  const arquivo = arquivoDaPagina(caminho);
  if (!existsSync(arquivo)) {
    problemas.push(`${caminho}: HTML não gerado (${relative(raiz, arquivo)})`);
    continue;
  }
  problemas.push(...conferirPagina(caminho, readFileSync(arquivo, 'utf8'), configuracao.urlSite));
}

const sitemap = join(pastaCliente, 'sitemap.xml');
const robots = join(pastaCliente, 'robots.txt');
if (!existsSync(sitemap)) problemas.push('sitemap.xml não gerado');
else
  problemas.push(
    ...conferirTexto('sitemap.xml', readFileSync(sitemap, 'utf8'), configuracao.urlSite),
  );
if (!existsSync(robots)) problemas.push('robots.txt não gerado');
else problemas.push(...conferirTexto('robots.txt', readFileSync(robots, 'utf8'), 'Sitemap: '));

if (problemas.length > 0) {
  process.stderr.write(`Pós-build falhou:\n- ${problemas.join('\n- ')}\n`);
  process.exit(1);
}

const hashes = listarHtml(pastaCliente).flatMap((arquivo) =>
  extrairScriptsInline(readFileSync(arquivo, 'utf8')).map(calcularHash),
);
const comMedicao = configuracao.idGa4 !== null || configuracao.idGtm !== null;
const csp = montarCsp(hashes, comMedicao);
mkdirSync(join(raiz, 'build', 'nginx'), { recursive: true });
writeFileSync(join(raiz, 'build', 'nginx', 'csp.conf'), montarConfNginx(csp));

process.stdout.write(
  `Pós-build: ${String(paginasPublicadas.length + 1)} páginas conferidas; CSP com ${String(new Set(hashes).size)} hashes${comMedicao ? ' e origens do Google (GA4/GTM)' : ''} em build/nginx/csp.conf\n`,
);
