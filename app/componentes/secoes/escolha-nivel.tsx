import { Check } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoNiveis } from '~/conteudo/niveis';

interface Propriedades {
  escolha: typeof conteudoNiveis.escolha;
  emTodos: typeof conteudoNiveis.emTodos;
}

/** Guia "qual nível escolher" e o que vale em qualquer nível (RF15). */
export function EscolhaNivel({ escolha, emTodos }: Propriedades) {
  return (
    <Secao rotuloId="titulo-escolha">
      <CabecalhoSecao
        id="titulo-escolha"
        sobretitulo={escolha.sobretitulo}
        titulo={escolha.titulo}
      />
      <ul className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {escolha.cenarios.map((cenario, indice) => (
          <li
            key={cenario.nivel}
            data-revelar=""
            className={`rounded-bloco border border-borda bg-superficie p-7 shadow-cartao ${atrasoRevelar(indice)}`}
          >
            <p className="font-mono text-sm font-semibold text-destaque">{cenario.nivel}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance">
              {cenario.situacao}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-texto-2">{cenario.texto}</p>
          </li>
        ))}
      </ul>
      <div data-revelar="" className="mt-10 rounded-bloco border-2 border-texto p-7 sm:p-9">
        <h3 className="text-lg font-semibold">{emTodos.titulo}</h3>
        <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
          {emTodos.itens.map((item) => (
            <li key={item} className="flex gap-3 text-[15px]">
              <Check
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-destaque"
                strokeWidth={2.5}
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Secao>
  );
}
