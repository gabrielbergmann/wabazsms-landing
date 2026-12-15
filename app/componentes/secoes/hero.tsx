import { Check } from 'lucide-react';
import { Link } from 'react-router';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { montarClassesBotao } from '~/componentes/ui/classes-botao';
import { conteudoInicio } from '~/conteudo/inicio';
import { DemoPedido } from './demo-pedido';

type Propriedades = typeof conteudoInicio.hero;

/**
 * Primeira dobra: um bloco escuro com o recorte do chip. À esquerda, a oferta e a ação; à
 * direita, a tela de pedido do app com o número e o código (DESIGN.md).
 */
export function Hero({
  assinatura,
  titulo,
  destaque,
  subtitulo,
  chamadaSecundaria,
  garantias,
}: Propriedades) {
  return (
    <section aria-labelledby="titulo-hero" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="escuro recorte-chip relative mx-auto max-w-7xl overflow-hidden rounded-bloco bg-noite">
        <p
          aria-hidden="true"
          className="dado px-6 pt-5 pr-16 text-[11px] tracking-[0.08em] text-texto-2 sm:px-12 sm:pt-7 sm:pr-24"
        >
          {assinatura}
        </p>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 pt-10 pb-12 sm:px-12 sm:pt-14 sm:pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pt-12 lg:pb-16">
          <div>
            <h1
              id="titulo-hero"
              className="display text-[2.4rem] text-texto sm:text-6xl lg:text-[4.2rem] xl:text-[4.6rem]"
            >
              {titulo}{' '}
              <span className="mt-3 block text-[1.55rem] leading-[1.08] text-destaque sm:text-4xl lg:text-[2.6rem]">
                {destaque}
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-texto-2 sm:text-xl">
              {subtitulo}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ChamadaCriarConta local="hero" tamanho="xl" comSeta />
              <Link
                to={chamadaSecundaria.caminho}
                className={montarClassesBotao('secundario', 'xl')}
              >
                {chamadaSecundaria.rotulo}
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {garantias.map((garantia) => (
                <li
                  key={garantia}
                  className="flex items-center gap-1.5 text-sm font-medium text-texto"
                >
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.75} />
                  {garantia}
                </li>
              ))}
            </ul>
          </div>
          <DemoPedido {...conteudoInicio.demo} />
        </div>
      </div>
    </section>
  );
}
