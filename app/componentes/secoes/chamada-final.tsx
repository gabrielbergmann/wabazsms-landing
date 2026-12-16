import { Check, Gift } from 'lucide-react';
import { Link } from 'react-router';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { ChipSim } from '~/componentes/ui/chip-sim';
import { LinkEntrar } from '~/componentes/ui/link-entrar';
import { conteudoGlobal } from '~/conteudo/global';
import { dadosEmpresa, linkWhatsapp } from '~/conteudo/marca';
import { conteudoChamadaFinal } from '~/conteudo/produto';

/** Chamada final (RF14): o verso do cartão do chip, com "Criar conta" e "Entrar". */
export function ChamadaFinal() {
  const {
    sobretitulo,
    titulo,
    texto,
    garantias,
    observacao,
    microcopia,
    indicacao,
    empresa,
    duvida,
  } = conteudoChamadaFinal;
  const whatsapp = linkWhatsapp();
  return (
    <section aria-labelledby="titulo-chamada-final" className="px-3 py-16 sm:px-5 sm:py-24">
      <div
        data-revelar=""
        className="escuro recorte-chip relative mx-auto max-w-7xl overflow-hidden rounded-bloco bg-noite px-6 py-16 sm:px-12 sm:py-20"
      >
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="titulo-chamada-final" className="display max-w-3xl text-[2.4rem] sm:text-6xl">
              {titulo}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-texto-2">
              {texto}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ChamadaCriarConta local="chamada_final" tamanho="xl" comSeta />
              <LinkEntrar local="chamada_final" variante="secundario" tamanho="xl" />
            </div>
            <p className="mt-4 text-sm text-texto-2">{microcopia}</p>
            <p className="mt-6">
              <Link
                to={indicacao.caminho}
                className="inline-flex items-center gap-2 rounded-full border border-texto/25 px-4 py-2 text-sm font-semibold transition-colors hover:border-acento"
              >
                <Gift aria-hidden="true" className="size-4 text-destaque" />
                {indicacao.texto}
              </Link>
            </p>
          </div>
          <div className="lg:pb-1">
            <ChipSim className="w-24" />
            <p className="mt-6 text-xl font-extrabold tracking-[-0.02em] [font-stretch:115%]">
              {sobretitulo}
            </p>
            <ul data-cascata="" className="mt-4 space-y-2">
              {garantias.map((garantia) => (
                <li key={garantia} className="flex items-center gap-2 text-sm font-medium">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.75} />
                  {garantia}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-texto-2">{observacao}</p>
            <div className="mt-6 border-t border-borda pt-5 text-sm">
              <p className="font-semibold">
                {empresa}
                {dadosEmpresa.cnpj ? (
                  <span className="dado ml-1 text-xs font-normal text-texto-2">
                    {conteudoGlobal.rodape.rotuloCnpj} {dadosEmpresa.cnpj}
                  </span>
                ) : null}
              </p>
              {whatsapp ? (
                <p className="mt-1 text-texto-2">
                  {duvida}{' '}
                  <a
                    href={whatsapp}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="font-semibold text-destaque underline"
                  >
                    {conteudoGlobal.rodape.whatsapp}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
