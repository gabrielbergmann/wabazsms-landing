type Metal = 'ouro' | 'prata' | 'bronze';

// Classes inteiras por metal (o Tailwind lê o código como texto).
const classesMetal: Readonly<Record<Metal, { corpo: string; linha: string }>> = {
  ouro: { corpo: 'fill-ouro', linha: 'stroke-ouro-escuro' },
  prata: { corpo: 'fill-prata', linha: 'stroke-prata-escuro' },
  bronze: { corpo: 'fill-bronze', linha: 'stroke-bronze-escuro' },
};

interface Propriedades {
  metal?: Metal;
  className?: string;
}

/** Contatos de um chip de SIM desenhados em SVG; o metal marca o nível. Sempre decorativo. */
export function ChipSim({ metal = 'ouro', className }: Propriedades) {
  const cores = classesMetal[metal];
  return (
    <svg aria-hidden="true" viewBox="0 0 100 80" className={className}>
      <rect x="1" y="1" width="98" height="78" rx="12" className={cores.corpo} />
      <path
        d="M1 27h33m32 0h33M1 53h33m32 0h33M34 1v78m32-78v78M34 27h32v26H34z"
        className={cores.linha}
        strokeWidth="2.5"
        fill="none"
      />
    </svg>
  );
}
