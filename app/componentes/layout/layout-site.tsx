import { ViewTransition, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { iniciarRevelarAoRolar } from '~/movimento/revelar-ao-rolar';
import { conteudoGlobal } from '~/conteudo/global';
import { Cabecalho } from './cabecalho';
import { Rodape } from './rodape';

export default function LayoutSite() {
  const { pathname } = useLocation();
  // Revelar ao rolar (spec 002, ADR-004): refeito a cada página, depois da hidratação.
  useEffect(() => iniciarRevelarAoRolar(document), [pathname]);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-padrao focus:bg-superficie focus:px-4 focus:py-2 focus:shadow-pop"
      >
        {conteudoGlobal.pularParaConteudo}
      </a>
      <Cabecalho />
      {/* Transição entre páginas (spec 002, ADR-006): o React Router navega dentro de
          startTransition e o <ViewTransition> anima só o conteúdo; cabeçalho fica parado. */}
      <ViewTransition default="pagina">
        <main id="conteudo" tabIndex={-1} className="focus:outline-none">
          <Outlet />
        </main>
        <Rodape />
      </ViewTransition>
    </>
  );
}
