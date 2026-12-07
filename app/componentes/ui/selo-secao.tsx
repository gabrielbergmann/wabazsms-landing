interface Propriedades {
  children: string;
}

/** Selo curto acima do título de uma seção: marca o que ainda depende da Meta ou está em desenvolvimento. */
export function SeloSecao({ children }: Propriedades) {
  return (
    <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-borda-forte bg-superficie px-3 py-1 text-xs font-semibold text-texto-2">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-alerta" />
      {children}
    </p>
  );
}
