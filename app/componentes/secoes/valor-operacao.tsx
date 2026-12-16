import {
  ArrowRight,
  LayoutDashboard,
  Link2,
  type LucideIcon,
  ShieldAlert,
  Smartphone,
  Wallet,
  Globe,
} from 'lucide-react';
import { Link } from 'react-router';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import { Secao } from '~/componentes/ui/secao';
import type { conteudoInicio } from '~/conteudo/inicio';

type Propriedades = typeof conteudoInicio.valor;
type Recurso = Propriedades['recursos'][number];

const icones: Record<Recurso['icone'], LucideIcon> = {
  numero: Smartphone,
  waba: Link2,
  bms: LayoutDashboard,
  restricao: ShieldAlert,
  landing: Globe,
  carteira: Wallet,
};

const classeLink =
  'group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-destaque';

function LinkRecurso({ link }: { link: Recurso['link'] }) {
  const conteudo = (
    <>
      {link.rotulo}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
      />
    </>
  );
  // Âncora da própria página: link comum; outra página: navegação do React Router.
  return link.caminho.startsWith('#') ? (
    <a href={link.caminho} className={classeLink}>
      {conteudo}
    </a>
  ) : (
    <Link to={link.caminho} className={classeLink}>
      {conteudo}
    </Link>
  );
}

/** O que a plataforma entrega além do número: um cartão por recurso, com link para o detalhe. */
export function ValorOperacao({ sobretitulo, titulo, texto, recursos }: Propriedades) {
  return (
    <Secao rotuloId="titulo-valor" id="valor" fundo="superficie">
      <CabecalhoSecao
        id="titulo-valor"
        sobretitulo={sobretitulo}
        titulo={titulo}
        subtitulo={texto}
      />
      <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recursos.map((recurso, indice) => {
          const Icone = icones[recurso.icone];
          return (
            <li
              key={recurso.titulo}
              data-revelar=""
              className={`flex ${atrasoRevelar(indice % 3)}`}
            >
              {/* O cartão fica num elemento interno: o atraso do revelar no li não atrasa o hover. */}
              <div className="group flex w-full flex-col rounded-bloco border border-borda bg-fundo p-7 transition-[translate,box-shadow,border-color] duration-300 ease-saida hover:border-borda-forte hover:shadow-cartao motion-safe:hover:-translate-y-1">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-padrao bg-destaque-suave text-destaque-forte transition-[scale,background-color,color] duration-300 ease-saida group-hover:bg-acento group-hover:text-branco motion-safe:group-hover:scale-110">
                    <Icone aria-hidden="true" className="size-5" strokeWidth={2.25} />
                  </span>
                  {'selo' in recurso && recurso.selo ? (
                    <span className="rounded-full border border-borda-forte px-2.5 py-0.5 text-xs font-semibold text-texto-2">
                      {recurso.selo}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{recurso.titulo}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-texto-2">
                  {recurso.texto}
                </p>
                <LinkRecurso link={recurso.link} />
              </div>
            </li>
          );
        })}
      </ul>
    </Secao>
  );
}
