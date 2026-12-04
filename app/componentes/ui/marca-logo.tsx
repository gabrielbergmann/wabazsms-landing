import { marca } from '~/conteudo/marca';

/** Símbolo (um chip de SIM em plástico laranja) e nome do produto, de conteudo/marca.ts. */
export function MarcaLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7 shrink-0">
        <path
          d="M3 1h16l6 6v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Z"
          className="fill-plastico"
        />
        <rect x="6.5" y="9" width="15" height="12" rx="2" className="fill-ouro" />
        <path
          d="M6.5 13h5m5 0h5M6.5 17h5m5 0h5M11.5 9v12m5-12v12"
          className="stroke-ouro-escuro"
          strokeWidth="1"
        />
      </svg>
      <span className="text-[17px] font-extrabold tracking-[-0.02em] text-texto [font-stretch:118%]">
        {marca.produto}
      </span>
    </span>
  );
}
