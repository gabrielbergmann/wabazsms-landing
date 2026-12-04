import type { ReactNode } from 'react';

interface Propriedades {
  endereco: string;
  className?: string;
  children: ReactNode;
}

/** Moldura de navegador desenhada em HTML para os mockups do produto (sem imagem). */
export function MolduraJanela({ endereco, className, children }: Propriedades) {
  return (
    <div
      className={`overflow-hidden rounded-bloco border border-borda bg-superficie shadow-elevada ${className ?? ''}`}
    >
      <div className="flex items-center gap-3 border-b border-borda bg-superficie-2/80 px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-borda-forte" />
          <span className="size-2.5 rounded-full bg-borda-forte" />
          <span className="size-2.5 rounded-full bg-borda-forte" />
        </span>
        <span className="mx-auto truncate rounded-padrao bg-superficie px-3 py-1 font-mono text-[11px] text-texto-2 shadow-cartao">
          {endereco}
        </span>
        <span aria-hidden="true" className="w-[42px]" />
      </div>
      {children}
    </div>
  );
}
