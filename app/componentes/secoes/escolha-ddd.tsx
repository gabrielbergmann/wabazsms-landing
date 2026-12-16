import { Check } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import { atrasoRevelar } from '~/componentes/ui/revelar';
import type { conteudoPrecos } from '~/conteudo/precos';

interface Propriedades {
  escolha: typeof conteudoPrecos.escolha;
  emTodos: typeof conteudoPrecos.emTodos;
}

/** Guia "qual DDD escolher" e o que vale nas duas opções. */
export function EscolhaDdd({ escolha, emTodos }: Propriedades) {
  return (
    <Secao rotuloId="titulo-escolha">
      <CabecalhoSecao
        id="titulo-escolha"
        sobretitulo={escolha.sobretitulo}
        titulo={escolha.titulo}
      />
      <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
        {escolha.cenarios.map((cenario, indice) => (
          <li
            key={cenario.opcao}
            data-revelar=""
            className={`rounded-bloco border border-borda bg-superficie p-7 shadow-cartao ${atrasoRevelar(indice)}`}
          >
            <p className="font-mono text-sm font-semibold text-destaque">{cenario.opcao}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance">
              {cenario.situacao}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-texto-2">{cenario.texto}</p>
          </li>
        ))}
      </ul>
      <div
        data-revelar=""
        className="mx-auto mt-10 max-w-5xl rounded-bloco border-2 border-texto p-7 sm:p-9"
      >
        <h3 className="text-lg font-semibold">{emTodos.titulo}</h3>
        <ul data-cascata="" className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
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
