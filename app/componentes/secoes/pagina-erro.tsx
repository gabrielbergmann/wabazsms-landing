import { Link } from 'react-router';
import { montarClassesBotao } from '~/componentes/ui/classes-botao';
import { conteudoNaoEncontrada as conteudo } from '~/conteudo/nao-encontrada';

interface Propriedades {
  tipo: 'nao-encontrada' | 'inesperado';
}

/** Página 404 e de erro inesperado, com caminho de volta. */
export function PaginaErro({ tipo }: Propriedades) {
  const titulo = tipo === 'nao-encontrada' ? conteudo.titulo : conteudo.erroInesperado.titulo;
  const texto = tipo === 'nao-encontrada' ? conteudo.texto : conteudo.erroInesperado.texto;
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-20 text-center">
      {tipo === 'nao-encontrada' ? (
        <p className="font-mono text-sm font-semibold text-destaque">{conteudo.codigo}</p>
      ) : null}
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{titulo}</h1>
      <p className="mt-4 text-lg text-texto-2">{texto}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className={montarClassesBotao('primario', 'lg')}>
          {conteudo.voltarInicio}
        </Link>
        <Link to="/perguntas-frequentes" className={montarClassesBotao('secundario', 'lg')}>
          {conteudo.verPerguntas}
        </Link>
      </div>
    </section>
  );
}
