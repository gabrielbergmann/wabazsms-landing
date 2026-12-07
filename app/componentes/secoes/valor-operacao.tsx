import { Check } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import type { conteudoInicio } from '~/conteudo/inicio';

type Propriedades = typeof conteudoInicio.valor;

/** Justifica o preço sem citar valor: o que se paga além do número avulso. */
export function ValorOperacao({ sobretitulo, titulo, texto, itens, aviso }: Propriedades) {
  return (
    <Secao rotuloId="titulo-valor" id="valor" fundo="superficie">
      <CabecalhoSecao
        id="titulo-valor"
        sobretitulo={sobretitulo}
        titulo={titulo}
        subtitulo={texto}
      />
      <ul
        data-revelar=""
        className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3.5 sm:grid-cols-2"
      >
        {itens.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] font-medium text-texto">
            <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-acento text-branco">
              <Check aria-hidden="true" className="size-3" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-texto-2">{aviso}</p>
    </Secao>
  );
}
