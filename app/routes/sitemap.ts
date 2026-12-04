import { gerarSitemap } from '~/seo/sitemap';

// Rota de recurso pré-renderizada em build/client/sitemap.xml (RF-SITE-01).
export function loader() {
  return new Response(gerarSitemap(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
