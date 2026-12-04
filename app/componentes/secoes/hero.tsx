import { Check } from 'lucide-react';
import { Link } from 'react-router';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { montarClassesBotao } from '~/componentes/ui/classes-botao';
import { conteudoInicio } from '~/conteudo/inicio';
import { DemoPedido } from './demo-pedido';

type Propriedades = typeof conteudoInicio.hero;

/**
 * Primeira dobra: a página é um cartão de chip em plástico laranja. A oferta e a ação estão
 * impressas no cartão; à direita, o chip com o número e a raspadinha do código (DESIGN.md).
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
      <div className="recorte-chip relative mx-auto max-w-7xl overflow-hidden rounded-bloco bg-plastico">
        <p
          aria-hidden="true"
          className="dado flex justify-between gap-6 px-6 pt-5 pr-16 text-[11px] tracking-[0.08em] text-tinta-plastico sm:px-12 sm:pt-7 sm:pr-24"
        >
          <span>8955 1100 2048 3184 62F</span>
          <span className="hidden sm:inline">{assinatura}</span>
        </p>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 pt-10 pb-12 sm:px-12 sm:pt-14 sm:pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pt-12 lg:pb-16">
          <div>
            <h1
              id="titulo-hero"
              className="display text-[2.75rem] text-texto sm:text-7xl lg:text-[5.1rem] xl:text-[5.6rem]"
            >
              {titulo} <span className="block">{destaque}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-tinta-plastico sm:text-xl">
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
