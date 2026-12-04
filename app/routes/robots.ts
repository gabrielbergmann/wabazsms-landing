import { gerarRobots } from '~/seo/sitemap';

// Rota de recurso pré-renderizada em build/client/robots.txt (RF-SITE-01).
export function loader() {
  return new Response(gerarRobots(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
