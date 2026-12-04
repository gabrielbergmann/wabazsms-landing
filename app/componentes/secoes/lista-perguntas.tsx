import { Plus } from 'lucide-react';
import type { Pergunta } from '~/conteudo/tipos';

/** Perguntas em acordeão nativo (<details>): resposta já no HTML; abre com altura animada. */
export function ListaPerguntas({ perguntas }: { perguntas: readonly Pergunta[] }) {
  return (
    <div className="divide-y divide-borda overflow-hidden rounded-cartao border border-texto/15 bg-superficie">
      {perguntas.map((item) => (
        <details key={item.id} id={item.id} className="pergunta group scroll-mt-24 px-5 sm:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-semibold tracking-tight transition-colors hover:text-destaque-forte sm:py-6 [&::-webkit-details-marker]:hidden">
            {item.pergunta}
            <span
              aria-hidden="true"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-borda text-texto-2 transition-[rotate,background-color,color,border-color] duration-300 ease-saida group-open:rotate-45 group-open:border-plastico group-open:bg-plastico group-open:text-texto"
            >
              <Plus className="size-3.5" strokeWidth={2.5} />
            </span>
          </summary>
          <p className="-mt-1 max-w-2xl pb-6 text-[15px] leading-relaxed text-texto-2">
            {item.resposta}
          </p>
        </details>
      ))}
    </div>
  );
}
