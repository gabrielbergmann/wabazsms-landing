interface Propriedades {
  id?: string;
  /** Mantido no conteúdo, mas não exibido: o título fala sozinho (DESIGN.md, sem sobretítulo). */
  sobretitulo?: string;
  titulo: string;
  subtitulo?: string;
  alinhamento?: 'centro' | 'esquerda';
  tom?: 'claro' | 'escuro';
}

const classesAlinhamento = {
  centro: 'mx-auto max-w-3xl text-center',
  esquerda: 'max-w-3xl',
} as const;

const classesTom = {
  claro: { titulo: 'text-texto', subtitulo: 'text-texto-2' },
  escuro: { titulo: 'text-branco', subtitulo: 'text-borda' },
} as const;

/** Título de seção (h2) com subtítulo opcional. */
export function CabecalhoSecao({
  id,
  titulo,
  subtitulo,
  alinhamento = 'centro',
  tom = 'claro',
}: Propriedades) {
  return (
    <div data-revelar="" className={classesAlinhamento[alinhamento]}>
      <h2 id={id} className={`titulo-secao text-[2.1rem] sm:text-5xl ${classesTom[tom].titulo}`}>
        {titulo}
      </h2>
      {subtitulo ? (
        <p
          className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${classesTom[tom].subtitulo}`}
        >
          {subtitulo}
        </p>
      ) : null}
    </div>
  );
}
