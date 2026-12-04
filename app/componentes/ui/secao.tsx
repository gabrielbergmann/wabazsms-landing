import type { ReactNode } from 'react';

interface Propriedades {
  rotuloId: string;
  id?: string;
  fundo?: 'fundo' | 'superficie' | 'nenhum';
  espaco?: 'normal' | 'compacto';
  children: ReactNode;
}

const classesFundo = {
  fundo: 'bg-fundo',
  superficie: 'border-y border-borda bg-superficie',
  nenhum: '',
} as const;

const classesEspaco = {
  normal: 'py-16 sm:py-24',
  compacto: 'py-12 sm:py-16',
} as const;

/** Bloco de seção com largura e espaçamento padrão; rotulado pelo título (aria-labelledby). */
export function Secao({
  rotuloId,
  id,
  fundo = 'fundo',
  espaco = 'normal',
  children,
}: Propriedades) {
  return (
    <section
      id={id}
      aria-labelledby={rotuloId}
      className={`relative scroll-mt-20 ${classesFundo[fundo]} ${classesEspaco[espaco]}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-12">{children}</div>
    </section>
  );
}
