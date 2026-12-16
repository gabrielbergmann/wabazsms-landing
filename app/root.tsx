import '@fontsource-variable/archivo/wdth.css';
import fonteArchivoLatina from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url';
import type { ReactNode } from 'react';
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from 'react-router';
import type { Route } from './+types/root';
import './app.css';
import { ProvedorConsentimento } from './componentes/consentimento/provedor-consentimento';
import { PaginaErro } from './componentes/secoes/pagina-erro';

export const links: Route.LinksFunction = () => [
  // Só o arquivo latino da Archivo (pesos e larguras), usado acima da dobra (skill seo).
  {
    rel: 'preload',
    href: fonteArchivoLatina,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  },
  // Ícones: .ico de 48 px para o Google e navegadores antigos, SVG para os atuais, PNG para
  // Android (manifesto) e iOS.
  { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/site.webmanifest' },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <ProvedorConsentimento>
      <Outlet />
    </ProvedorConsentimento>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const naoEncontrada = isRouteErrorResponse(error) && error.status === 404;
  return <PaginaErro tipo={naoEncontrada ? 'nao-encontrada' : 'inesperado'} />;
}
