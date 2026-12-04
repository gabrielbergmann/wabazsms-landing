import type { ReactNode } from 'react';

interface Propriedades {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Único jeito de abrir link em outra aba: sempre com rel="noopener noreferrer" (skill seguranca). */
export function LinkExterno({ href, className, children }: Propriedades) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
