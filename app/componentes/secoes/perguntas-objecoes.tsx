import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Secao } from '~/componentes/ui/secao';
import type { Pergunta } from '~/conteudo/tipos';
import { ListaPerguntas } from './lista-perguntas';

interface Propriedades {
  sobretitulo: string;
  titulo: string;
  verTodas: string;
  perguntas: readonly Pergunta[];
}

/** Perguntas que matam objeção, com título fixo ao lado no desktop (RF13). */
export function PerguntasObjecoes({ titulo, verTodas, perguntas }: Propriedades) {
  return (
    <Secao rotuloId="titulo-perguntas" fundo="superficie">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-revelar="" className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="titulo-perguntas" className="titulo-secao text-[2.1rem] sm:text-5xl">
            {titulo}
          </h2>
          <Link
            to="/perguntas-frequentes"
            className="group mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-destaque"
          >
            {verTodas}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div data-revelar="">
          <ListaPerguntas perguntas={perguntas} />
        </div>
      </div>
    </Secao>
  );
}
