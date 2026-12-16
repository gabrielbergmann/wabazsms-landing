import { ArrowRight, Check, X } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { MarcaLogo } from '~/componentes/ui/marca-logo';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoInicio } from '~/conteudo/inicio';

type Propriedades = typeof conteudoInicio.jeitoAntigo;

const inclinacoes = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'] as const;
const deslocamentos = ['ml-0', 'ml-3 sm:ml-6', 'ml-1 sm:ml-2', 'ml-4 sm:ml-8'] as const;

const classesEstado = {
  entregue:
    'rounded-full bg-acento px-2 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap text-branco',
  aguardando:
    'rounded-full border border-texto/25 px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-texto-2',
  devolvido:
    'rounded-full bg-superficie-3 px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-texto-2',
} as const;

/** A dor (o jeito antigo) contra o fluxo do WabazSMS, item por item (RF07). */
export function JeitoAntigo({ sobretitulo, titulo, subtitulo, antes, depois }: Propriedades) {
  return (
    <Secao rotuloId="titulo-jeito-antigo">
      <CabecalhoSecao
        id="titulo-jeito-antigo"
        sobretitulo={sobretitulo}
        titulo={titulo}
        subtitulo={subtitulo}
      />
      <div className="relative mt-16 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2 lg:gap-10">
        <div data-revelar="" className="rounded-bloco bg-superficie-2 p-6 sm:p-8">
          <h3 className="text-lg font-extrabold tracking-[-0.02em] text-texto-2 [font-stretch:112%]">
            {antes.titulo}
          </h3>
          <div aria-hidden="true" className="mt-6 space-y-2.5">
            {antes.abas.map((aba, indice) => (
              <div
                key={aba.nome}
                className={`flex w-fit max-w-full items-center gap-2 rounded-padrao border border-borda bg-superficie px-3 py-2 text-[12px] whitespace-nowrap sm:gap-3 sm:text-[13px] shadow-cartao grayscale-[30%] ${inclinacoes[indice] ?? ''} ${deslocamentos[indice] ?? ''}`}
              >
                <span className="size-2 rounded-full bg-borda-forte" />
                <span className="font-medium text-texto-2">{aba.nome}</span>
                <span className="rounded-full border border-texto/25 px-2 py-0.5 font-mono text-[11px] text-texto-2">
                  {aba.alerta}
                </span>
              </div>
            ))}
          </div>
          <ul data-cascata="" className="mt-8 space-y-3.5">
            {antes.itens.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] text-texto-2">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-texto/25 text-texto-2">
                  <X aria-hidden="true" className="size-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 z-10 hidden size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-borda bg-superficie shadow-elevada lg:inline-flex"
        >
          <ArrowRight className="size-5 text-destaque" />
        </span>

        <div
          data-revelar=""
          className={`relative isolate overflow-hidden rounded-bloco border-2 border-texto bg-superficie p-6 shadow-elevada sm:p-8 ${atrasoRevelar(1)}`}
        >
          <h3 className="text-lg font-extrabold tracking-[-0.02em] [font-stretch:112%]">
            {depois.titulo}
          </h3>
          <div aria-hidden="true" className="mt-6 overflow-hidden border-y border-borda">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-borda px-1 py-3">
              <MarcaLogo />
              <span className="flex items-center gap-1.5 rounded-full bg-texto px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-branco sm:text-xs">
                <span className="size-1.5 rounded-full bg-acento-claro" />
                {depois.resumo}
              </span>
            </div>
            <ul data-cascata="" className="divide-y divide-borda text-[13px]">
              {depois.pedidos.map((pedido) => (
                <li key={pedido.numero} className="flex items-center gap-3 px-1 py-2.5">
                  <span className="flex-1 font-medium sm:w-14 sm:flex-none">{pedido.nivel}</span>
                  <span className="hidden flex-1 font-mono text-texto-2 sm:inline">
                    {pedido.numero}
                  </span>
                  <span className={classesEstado[pedido.tom]}>{pedido.estado}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul data-cascata="" className="mt-8 space-y-3.5">
            {depois.itens.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] font-medium text-texto">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-acento text-branco">
                  <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Secao>
  );
}
