import { Menu, X } from 'lucide-react';
import { useId, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { conteudoGlobal } from '~/conteudo/global';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { LinkEntrar } from '~/componentes/ui/link-entrar';
import { MarcaLogo } from '~/componentes/ui/marca-logo';

const classeLinkNavegacao = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'rounded-padrao px-3 py-1.5 text-sm font-semibold text-texto underline decoration-acento decoration-2 underline-offset-[6px]'
    : 'rounded-padrao px-3 py-1.5 text-sm font-semibold text-texto-2 transition-colors hover:text-texto';

const classeLinkMovel = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'block rounded-padrao px-3 py-2.5 text-base font-medium text-texto bg-superficie-3'
    : 'block rounded-padrao px-3 py-2.5 text-base font-medium text-texto-2 hover:bg-superficie-3';

export function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);
  const idMenu = useId();
  const fecharMenu = () => {
    setMenuAberto(false);
  };

  return (
    <header
      className="cabecalho-site sticky top-0 z-40 border-b border-borda bg-fundo"
      onKeyDown={(evento) => {
        if (evento.key === 'Escape' && menuAberto) fecharMenu();
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          aria-label={conteudoGlobal.inicio}
          className="rounded-padrao"
          onClick={fecharMenu}
        >
          <MarcaLogo />
        </Link>

        <nav aria-label={conteudoGlobal.menu.rotuloNavegacao} className="hidden md:block">
          <ul className="flex items-center gap-2">
            {conteudoGlobal.navegacao.map((item) => (
              <li key={item.caminho}>
                {'selo' in item ? (
                  // Âncora da Início: link comum (NavLink marcaria "ativo" em toda a Início).
                  <Link
                    to={item.caminho}
                    className="inline-flex items-center gap-1.5 rounded-padrao px-3 py-1.5 text-sm font-semibold text-texto-2 transition-colors hover:text-texto"
                  >
                    {item.rotulo}
                    <span className="rounded-full bg-acento px-1.5 py-0.5 text-[10px] font-bold text-branco">
                      {item.selo}
                    </span>
                  </Link>
                ) : (
                  <NavLink to={item.caminho} className={classeLinkNavegacao}>
                    {item.rotulo}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LinkEntrar local="cabecalho" />
          <ChamadaCriarConta local="cabecalho" comSeta />
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-padrao text-texto hover:bg-superficie-3 md:hidden"
          aria-expanded={menuAberto}
          aria-controls={idMenu}
          aria-label={menuAberto ? conteudoGlobal.menu.fechar : conteudoGlobal.menu.abrir}
          onClick={() => {
            setMenuAberto((aberto) => !aberto);
          }}
        >
          {menuAberto ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <div
        id={idMenu}
        hidden={!menuAberto}
        className="border-t border-borda bg-superficie px-5 pt-3 pb-5 md:hidden"
      >
        <nav aria-label={conteudoGlobal.menu.rotuloNavegacao}>
          <ul className="space-y-1">
            {conteudoGlobal.navegacao.map((item) => (
              <li key={item.caminho}>
                {'selo' in item ? (
                  <Link
                    to={item.caminho}
                    className="flex items-center gap-2 rounded-padrao px-3 py-2.5 text-base font-medium text-texto-2 hover:bg-superficie-3"
                    onClick={fecharMenu}
                  >
                    {item.rotulo}
                    <span className="rounded-full bg-acento px-2 py-0.5 text-xs font-bold text-branco">
                      {item.selo}
                    </span>
                  </Link>
                ) : (
                  <NavLink to={item.caminho} className={classeLinkMovel} onClick={fecharMenu}>
                    {item.rotulo}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <LinkEntrar local="menu_movel" variante="secundario" aoClicar={fecharMenu} />
          <ChamadaCriarConta local="menu_movel" aoClicar={fecharMenu} />
        </div>
      </div>
    </header>
  );
}
