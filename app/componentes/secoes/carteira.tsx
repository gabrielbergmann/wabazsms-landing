import { Check, Wallet } from 'lucide-react';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoComoFunciona } from '~/conteudo/como-funciona';

type Propriedades = typeof conteudoComoFunciona.carteira;

const corLancamento = {
  credito: 'text-destaque',
  reserva: 'text-texto-2',
} as const;

/** Carteira pré-paga: reserva, cobrança e devolução, com mockup do saldo. */
export function Carteira({ sobretitulo, titulo, texto, itens, mockup }: Propriedades) {
  return (
    <Secao rotuloId="titulo-carteira" fundo="superficie">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div data-revelar="">
          <h2 id="titulo-carteira" className="titulo-secao text-[2.1rem] sm:text-5xl">
            {titulo}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-texto-2">{texto}</p>
          <ul className="mt-8 space-y-3">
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
        </div>
        <figure
          data-revelar=""
          className={`rounded-bloco border border-borda bg-fundo p-6 shadow-elevada sm:p-8 ${atrasoRevelar(1)}`}
        >
          <div aria-hidden="true">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Wallet className="size-4 text-destaque" />
              {sobretitulo}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-cartao border border-borda bg-superficie p-4">
                <p className="text-xs text-texto-2">{mockup.rotuloDisponivel}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {mockup.disponivel}
                </p>
              </div>
              <div className="rounded-cartao border border-destaque-borda bg-destaque-suave p-4">
                <p className="text-xs text-destaque-forte">{mockup.rotuloReservado}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {mockup.reservado}
                </p>
              </div>
            </div>
            <ul className="mt-4 divide-y divide-borda rounded-cartao border border-borda bg-superficie">
              {mockup.lancamentos.map((lancamento) => (
                <li
                  key={lancamento.descricao}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <span className="text-texto-2">{lancamento.descricao}</span>
                  <span
                    className={`font-mono font-medium tabular-nums ${corLancamento[lancamento.tipo]}`}
                  >
                    {lancamento.valor}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="mt-3 text-xs text-texto-2">{mockup.legenda}</figcaption>
        </figure>
      </div>
    </Secao>
  );
}
