import { configSite, montarUrlAbsoluta } from './config';
import { paginasPublicadas } from './rotas';

const escaparXml = (texto: string) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function gerarSitemap(urlBase: string = configSite.urlBase): string {
  const urls = paginasPublicadas
    .map(
      (pagina) =>
        `  <url><loc>${escaparXml(montarUrlAbsoluta(pagina.caminho, urlBase))}</loc><lastmod>${pagina.atualizadoEm}</lastmod></url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function gerarRobots(urlBase: string = configSite.urlBase): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${montarUrlAbsoluta('/sitemap.xml', urlBase)}\n`;
}
