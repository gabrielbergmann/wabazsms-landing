import { Check, Clock3, Info } from 'lucide-react';
import { MolduraJanela } from '~/componentes/ui/moldura-janela';
import { Secao } from '~/componentes/ui/secao';
import { SeloSecao } from '~/componentes/ui/selo-secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoLandingVerificacao } from '~/conteudo/produto';

type Propriedades = typeof conteudoLandingVerificacao;

/** Landing de verificação da BM: prazos e preços do RF-LP-02 e o aviso do RF-LP-08 (RF11). */
export function LandingVerificacao({
  selo,
  titulo,
  texto,
  rotuloPlanos,
  planos,
  cobranca,
  itens,
  aviso,
  mockup,
}: Propriedades) {
  return (
    <Secao rotuloId="titulo-landing" id="verificacao-bm" fundo="superficie">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div data-revelar="" className="order-2 lg:order-1">
          <div aria-hidden="true">
            <MolduraJanela endereco={mockup.endereco} className="lg:-rotate-1">
              <div className="bg-fundo">
                <div className="flex items-center justify-between border-b border-borda bg-superficie px-5 py-3">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <span className="size-5 rounded-[6px] bg-noite" />
                    {mockup.empresa}
                  </span>
                  <span className="hidden gap-4 text-xs text-texto-2 sm:flex">
                    {mockup.menu.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </span>
                </div>
                <div className="px-6 py-8">
                  <p className="text-2xl font-semibold tracking-tight">{mockup.titulo}</p>
                  <p className="mt-2 max-w-xs text-sm text-texto-2">{mockup.texto}</p>
                  <dl className="mt-6 divide-y divide-borda border-y border-borda text-xs">
                    {mockup.detalhes.map((detalhe) => (
                      <div key={detalhe.rotulo} className="flex justify-between gap-4 py-2">
                        <dt className="text-texto-2">{detalhe.rotulo}</dt>
                        <dd className="dado truncate text-texto">{detalhe.valor}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-borda bg-superficie px-5 py-3 text-[11px] text-texto-2">
                  {mockup.rodape.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </MolduraJanela>
            <p className="relative z-10 mt-3 ml-auto flex w-fit items-center gap-2 rounded-full bg-texto px-3 py-1.5 text-xs font-medium text-branco sm:-mt-5 lg:mr-6">
              <span className="size-2 rounded-full bg-acento-claro" />
              {mockup.status}
              <span className="flex items-center gap-1 text-borda">
                <Clock3 className="size-3" />
                {mockup.restante}
              </span>
            </p>
          </div>
          <p className="mt-4 text-xs text-texto-2">{mockup.legenda}</p>
        </div>

        <div data-revelar="" className={`order-1 lg:order-2 ${atrasoRevelar(1)}`}>
          <SeloSecao>{selo}</SeloSecao>
          <h2 id="titulo-landing" className="titulo-secao text-[2.1rem] sm:text-5xl">
            {titulo}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-texto-2">{texto}</p>

          <h3 className="mt-8 text-sm font-bold text-texto">{rotuloPlanos}</h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {planos.map((plano) => (
              <li
                key={plano.prazo}
                className="flex items-baseline justify-between gap-3 rounded-cartao border-2 border-texto/10 px-4 py-3 sm:block sm:px-3 sm:py-4 sm:text-center"
              >
                <span className="block text-xl font-extrabold tracking-tight tabular-nums">
                  {plano.prazo}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-texto-2">{cobranca}</p>

          <ul className="mt-6 space-y-2.5">
            {itens.map((item) => (
              <li key={item} className="flex gap-3 text-[15px]">
                <Check
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-destaque"
                  strokeWidth={2.5}
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex gap-2.5 rounded-cartao border-2 border-texto/15 px-4 py-3 text-sm text-texto">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destaque" />
            {aviso}
          </p>
        </div>
      </div>
    </Secao>
  );
}
