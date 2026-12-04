import { Link } from 'react-router';
import { conteudoGlobal } from '~/conteudo/global';
import { useConsentimento } from '~/componentes/consentimento/contexto-consentimento';
import { registrarEvento } from '~/analytics/eventos';
import { linksApp } from '~/configuracao/links-app';
import { MarcaLogo } from '~/componentes/ui/marca-logo';

const { rodape } = conteudoGlobal;
const classeLink = 'text-sm text-texto-2 transition-colors hover:text-texto';

export function Rodape() {
  const { disponivel, abrirPreferencias } = useConsentimento();

  return (
    <footer className="border-t border-borda bg-superficie">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.6fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Link to="/" aria-label={conteudoGlobal.inicio} className="inline-block rounded-padrao">
            <MarcaLogo />
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-texto-2">{rodape.descricao}</p>
        </div>

        {rodape.grupos.map((grupo) => (
          <nav key={grupo.id} aria-label={grupo.titulo}>
            <h2 className="text-sm font-semibold text-texto">{grupo.titulo}</h2>
            <ul className="mt-3 space-y-2">
              {grupo.links.map((link) => (
                <li key={link.caminho}>
                  <Link to={link.caminho} className={classeLink}>
                    {link.rotulo}
                  </Link>
                </li>
              ))}
              {grupo.id === 'legal' && disponivel ? (
                <li>
                  <button type="button" className={classeLink} onClick={abrirPreferencias}>
                    {rodape.preferenciasCookies}
                  </button>
                </li>
              ) : null}
            </ul>
          </nav>
        ))}

        <nav aria-label={rodape.tituloConta}>
          <h2 className="text-sm font-semibold text-texto">{rodape.tituloConta}</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={linksApp.cadastro}
                className={classeLink}
                onClick={() => {
                  registrarEvento('clique_criar_conta', { local: 'rodape' });
                }}
              >
                {conteudoGlobal.chamadaCriarConta}
              </a>
            </li>
            <li>
              <a
                href={linksApp.login}
                className={classeLink}
                onClick={() => {
                  registrarEvento('clique_entrar', { local: 'rodape' });
                }}
              >
                {conteudoGlobal.entrar}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-borda">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 text-xs text-texto-2 sm:flex-row sm:justify-between sm:px-8">
          <p>{rodape.direitos}</p>
          <p>{rodape.independencia}</p>
        </div>
      </div>
    </footer>
  );
}
