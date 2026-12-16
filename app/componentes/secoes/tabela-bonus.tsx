import { Check, Gift } from 'lucide-react';
import { CabecalhoSecao } from '~/componentes/ui/cabecalho-secao';
import { Secao } from '~/componentes/ui/secao';
import type { conteudoPrecos } from '~/conteudo/precos';

interface Propriedades {
  bonus: typeof conteudoPrecos.bonus;
  exemplo: typeof conteudoPrecos.exemplo;
}

const classeCelula = 'px-3 py-3 align-top sm:px-6 sm:py-4 sm:align-middle';

/** Faixas de bônus por depósito com o preço real do número, o bônus de boas-vindas e um exemplo. */
export function TabelaBonus({ bonus, exemplo }: Propriedades) {
  return (
    <Secao rotuloId="titulo-bonus" id="bonus" fundo="superficie">
      <CabecalhoSecao
        id="titulo-bonus"
        sobretitulo={bonus.sobretitulo}
        titulo={bonus.titulo}
        subtitulo={bonus.subtitulo}
      />
      {/* Celular: um cartão por faixa. A tabela entra a partir do tablet (display: none tira a
          versão escondida da leitura de tela, então o conteúdo não se repete). */}
      <ul data-revelar="" data-cascata="" className="mt-12 space-y-3 sm:hidden">
        {bonus.faixas.map((faixa, posicao) => {
          const maior = posicao === bonus.faixas.length - 1;
          return (
            <li
              key={faixa.deposito}
              className={`rounded-bloco border border-borda p-5 shadow-cartao ${maior ? 'bg-destaque-suave' : 'bg-superficie'}`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="dado text-[15px] font-semibold">{faixa.deposito}</p>
                {faixa.bonus === null ? (
                  <p className="text-sm text-texto-3">{bonus.semBonus}</p>
                ) : (
                  <p className="dado font-bold text-destaque">{faixa.bonus}</p>
                )}
              </div>
              {faixa.exemplo === null ? null : (
                <p className="mt-1 text-xs text-texto-2">{faixa.exemplo}</p>
              )}
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-borda pt-3">
                <div>
                  <dt className="text-xs text-texto-2">{bonus.colunas.aleatorio}</dt>
                  <dd className="dado mt-0.5 font-semibold">{faixa.aleatorio}</dd>
                </div>
                <div>
                  <dt className="text-xs text-texto-2">{bonus.colunas.fixo}</dt>
                  <dd className="dado mt-0.5 font-semibold">{faixa.fixo}</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
      <div
        data-revelar=""
        className="mt-14 hidden overflow-x-auto rounded-bloco border border-borda bg-superficie shadow-cartao sm:block"
      >
        <table className="w-full border-collapse text-left text-[13px] sm:text-[15px]">
          <caption className="sr-only">{bonus.legenda}</caption>
          <thead>
            <tr className="text-texto-2">
              <th scope="col" className={`${classeCelula} font-medium`}>
                {bonus.colunas.deposito}
              </th>
              <th scope="col" className={`${classeCelula} font-medium`}>
                {bonus.colunas.bonus}
              </th>
              <th scope="col" className={`${classeCelula} font-medium`}>
                {bonus.colunas.aleatorio}
              </th>
              <th scope="col" className={`${classeCelula} font-medium`}>
                {bonus.colunas.fixo}
              </th>
            </tr>
          </thead>
          <tbody data-cascata="">
            {bonus.faixas.map((faixa, posicao) => {
              const maior = posicao === bonus.faixas.length - 1;
              return (
                <tr
                  key={faixa.deposito}
                  className={`border-t border-borda ${maior ? 'bg-destaque-suave' : ''}`}
                >
                  <th scope="row" className={`${classeCelula} font-semibold text-texto`}>
                    <span className="dado">{faixa.deposito}</span>
                  </th>
                  <td className={classeCelula}>
                    {faixa.bonus === null ? (
                      <span className="text-texto-3">{bonus.semBonus}</span>
                    ) : (
                      <>
                        <span className="dado font-bold text-destaque">{faixa.bonus}</span>
                        <span className="block text-xs text-texto-2">{faixa.exemplo}</span>
                      </>
                    )}
                  </td>
                  <td className={`${classeCelula} dado font-semibold`}>{faixa.aleatorio}</td>
                  <td className={`${classeCelula} dado font-semibold`}>{faixa.fixo}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <div
          data-revelar=""
          className="escuro recorte-chip flex gap-4 rounded-bloco bg-noite p-7 sm:p-8"
        >
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-acento text-branco">
            <Gift aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="text-xl font-extrabold tracking-[-0.02em] [font-stretch:112%]">
              {bonus.boasVindas.titulo}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-texto-2">
              {bonus.boasVindas.texto}
            </p>
          </div>
        </div>
        <div data-revelar="" className="rounded-bloco border border-borda bg-fundo p-7 sm:p-8">
          <h3 className="text-lg font-semibold">{exemplo.titulo}</h3>
          <dl className="mt-4 space-y-2 text-[15px]">
            {exemplo.linhas.map((linha) => (
              <div
                key={linha.rotulo}
                className="flex items-baseline justify-between gap-4 border-b border-borda pb-2"
              >
                <dt className="text-texto-2">{linha.rotulo}</dt>
                <dd className="dado font-bold">{linha.valor}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-texto-2">{exemplo.nota}</p>
        </div>
      </div>

      <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-texto-2">
        {bonus.regras.map((regra) => (
          <li key={regra} className="flex gap-2">
            <Check
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-destaque"
              strokeWidth={2.5}
            />
            {regra}
          </li>
        ))}
      </ul>
    </Secao>
  );
}
