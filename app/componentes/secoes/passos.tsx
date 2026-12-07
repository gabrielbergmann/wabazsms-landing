import { Check, Copy } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoPassos } from '~/conteudo/produto';

type Propriedades = Omit<typeof conteudoPassos, 'sobretitulo'> & { sobretitulo: string };
type Miniaturas = typeof conteudoPassos.miniaturas;
type IdPasso = (typeof conteudoPassos.passos)[number]['id'];

// Padrão fixo do "QR Code" desenhado (decorativo): 1 = quadrado preenchido.
const PADRAO_QR = [
  1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 1,
  0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1,
] as const;

function MiniaturaPasso({ id, miniaturas }: { id: IdPasso; miniaturas: Miniaturas }) {
  if (id === 'recarga') {
    return (
      <div className="flex items-center gap-4">
        <span className="grid size-16 shrink-0 grid-cols-7 gap-px rounded-padrao border border-borda bg-superficie p-1.5">
          {PADRAO_QR.map((celula, posicao) => (
            <span
              key={posicao}
              className={celula === 1 ? 'rounded-[1px] bg-texto' : 'bg-transparent'}
            />
          ))}
        </span>
        <span>
          <span className="block text-[11px] text-texto-2">{miniaturas.pix.rotulo}</span>
          <span className="block font-mono text-lg font-semibold">{miniaturas.pix.valor}</span>
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-destaque-suave px-2 py-0.5 text-[11px] font-semibold text-destaque-forte">
            <Check className="size-3" strokeWidth={3} />
            {miniaturas.pix.status}
          </span>
        </span>
      </div>
    );
  }
  if (id === 'nivel') {
    return (
      <div className="flex gap-1.5">
        {miniaturas.niveis.map((nivel, posicao) => (
          <span
            key={nivel}
            className={
              posicao === miniaturas.niveis.length - 1
                ? 'flex-1 rounded-padrao border border-texto bg-texto px-2 py-3 text-center text-xs font-semibold text-branco'
                : 'flex-1 rounded-padrao border border-borda bg-superficie px-2 py-3 text-center text-xs font-medium text-texto-2'
            }
          >
            {nivel}
          </span>
        ))}
      </div>
    );
  }
  if (id === 'numero') {
    return (
      <div className="rounded-padrao border border-borda bg-superficie px-3 py-2.5">
        <span className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-texto-2">{miniaturas.numero.rotulo}</span>
          <Copy className="size-3.5 text-texto-3" />
        </span>
        <span className="mt-1 block font-mono text-sm font-semibold whitespace-nowrap">
          {miniaturas.numero.valor}
        </span>
      </div>
    );
  }
  return (
    <div>
      <span className="flex gap-1">
        {miniaturas.codigo.digitos.map((digito, posicao) => (
          <span
            key={posicao}
            className="inline-flex h-9 flex-1 items-center justify-center rounded-padrao border border-borda bg-superficie font-mono text-lg font-semibold"
          >
            {digito}
          </span>
        ))}
      </span>
      <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-destaque-suave px-2 py-0.5 text-[11px] font-semibold text-destaque-forte">
        <Check className="size-3" strokeWidth={3} />
        {miniaturas.codigo.status}
      </span>
    </div>
  );
}

/** Quatro passos do pedido, cada um com a miniatura da tela do app (RF08). */
export function Passos({
  sobretitulo,
  titulo,
  subtitulo,
  passos,
  opcional,
  miniaturas,
}: Propriedades) {
  return (
    <Secao rotuloId="titulo-passos" id="como-funciona" fundo="superficie">
      <CabecalhoSecao
        id="titulo-passos"
        sobretitulo={sobretitulo}
        titulo={titulo}
        subtitulo={subtitulo}
      />
      <div className="relative mt-16">
        <span
          aria-hidden="true"
          className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-borda lg:block"
        >
          <span className="linha-progresso absolute inset-0 bg-texto" />
        </span>
        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((passo, indice) => (
            <li key={passo.id} data-revelar="" className={`relative ${atrasoRevelar(indice)}`}>
              <span className="relative z-10 mx-auto mb-6 hidden size-10 items-center justify-center rounded-full bg-texto font-mono text-sm font-semibold text-acento-claro lg:flex">
                {String(indice + 1).padStart(2, '0')}
              </span>
              <div className="h-full">
                <div
                  aria-hidden="true"
                  className="flex h-32 flex-col justify-center rounded-cartao bg-superficie-2 p-4"
                >
                  <MiniaturaPasso id={passo.id} miniaturas={miniaturas} />
                </div>
                <h3 className="mt-5 flex items-baseline gap-2 text-xl font-extrabold tracking-[-0.02em] [font-stretch:112%]">
                  <span className="font-mono text-sm text-destaque lg:hidden">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  {passo.titulo}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-texto-2">{passo.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <div
          data-revelar=""
          className="mt-8 rounded-cartao border-2 border-dashed border-borda-forte px-5 py-4 sm:px-6"
        >
          <h3 className="text-base font-extrabold tracking-[-0.02em] [font-stretch:112%]">
            {opcional.titulo}
          </h3>
          <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-texto-2">
            {opcional.texto}
          </p>
        </div>
      </div>
    </Secao>
  );
}
