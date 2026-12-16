import { Building2, Check, Plus, RefreshCw, TriangleAlert } from 'lucide-react';
import { MolduraJanela } from '~/componentes/ui/moldura-janela';
import { Secao } from '~/componentes/ui/secao';
import { SeloSecao } from '~/componentes/ui/selo-secao';
import type { conteudoGestaoBms, QualidadeWaba } from '~/conteudo/produto';

type Propriedades = typeof conteudoGestaoBms;

// Selos de qualidade como no app (classes inteiras, sem estilo inline).
const classesQualidade: Readonly<Record<QualidadeWaba, string>> = {
  Alta: 'bg-destaque-suave text-destaque-forte',
  Média: 'bg-alerta-suave text-alerta',
  Baixa: 'bg-perigo-suave text-perigo',
};

// Colunas de largura fixa para o cabeçalho e as linhas alinharem; no celular a contagem de
// números sai para o nome da WABA caber.
const gradeWaba =
  'grid grid-cols-[minmax(0,1fr)_5.5rem_4.25rem] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_6rem_4.5rem_4rem] sm:gap-3';

/** Diferencial: as BMs conectadas pelo Embedded Signup, com WABAs, limites e qualidade (HU07). */
export function GestaoBms({ selo, titulo, texto, itens, aviso, mockup }: Propriedades) {
  return (
    <Secao rotuloId="titulo-bms" id="bms">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div data-revelar="" className="lg:order-2">
          {selo ? <SeloSecao>{selo}</SeloSecao> : null}
          <h2 id="titulo-bms" className="titulo-secao text-[2.1rem] sm:text-5xl">
            {titulo}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-texto-2">{texto}</p>
          <ul data-cascata="" className="mt-8 space-y-3">
            {itens.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] text-texto">
                <Check
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-destaque"
                  strokeWidth={2.5}
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-texto-2">{aviso}</p>
        </div>

        <div data-revelar="" className="lg:order-1">
          <div role="img" aria-label={mockup.rotulo}>
            <MolduraJanela endereco={mockup.endereco}>
              <div aria-hidden="true" className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold tracking-tight">{mockup.titulo}</p>
                    <p className="text-xs text-texto-2">{mockup.resumo}</p>
                  </div>
                  <span className="inline-flex h-8 items-center gap-1.5 rounded-padrao bg-acento px-3 text-xs font-semibold text-branco">
                    <Plus className="size-3.5" strokeWidth={2.5} />
                    {mockup.acao}
                  </span>
                </div>

                <div
                  className={`${gradeWaba} mt-5 px-3 text-[10px] font-semibold tracking-wide whitespace-nowrap text-texto-3 uppercase`}
                >
                  <span>{mockup.colunas.waba}</span>
                  <span>{mockup.colunas.limite}</span>
                  <span>{mockup.colunas.qualidade}</span>
                  <span className="hidden text-right sm:block">{mockup.colunas.numeros}</span>
                </div>

                <ul data-cascata="" className="mt-2 space-y-3">
                  {mockup.bms.map((bm) => (
                    <li
                      key={bm.nome}
                      className={`rounded-cartao border ${bm.atencao ? 'border-alerta/30 bg-alerta-suave/60' : 'border-borda'}`}
                    >
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3 py-2.5">
                        <span className="inline-flex size-6 items-center justify-center rounded-padrao bg-superficie-2 text-texto-2">
                          <Building2 className="size-3.5" />
                        </span>
                        <span className="text-sm font-semibold">{bm.nome}</span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            bm.atencao
                              ? 'bg-alerta-suave text-alerta'
                              : 'bg-destaque-suave text-destaque-forte'
                          }`}
                        >
                          {bm.atencao ? (
                            <TriangleAlert className="size-3" />
                          ) : (
                            <Check className="size-3" strokeWidth={2.75} />
                          )}
                          {bm.status}
                        </span>
                        <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-texto-2">
                          {bm.atencao ? null : <RefreshCw className="size-3" />}
                          {bm.detalhe}
                        </span>
                      </div>
                      {bm.wabas.length > 0 ? (
                        <ul className="divide-y divide-borda border-t border-borda">
                          {bm.wabas.map((waba) => (
                            <li key={waba.nome} className={`${gradeWaba} px-3 py-2 text-[13px]`}>
                              <span className="truncate">{waba.nome}</span>
                              <span className="dado text-xs">{waba.limite}</span>
                              <span
                                className={`justify-self-start rounded-full px-2 py-0.5 text-[11px] font-semibold ${classesQualidade[waba.qualidade]}`}
                              >
                                {waba.qualidade}
                              </span>
                              <span className="dado hidden text-right text-xs sm:block">
                                {waba.numeros}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </MolduraJanela>
          </div>
          <p className="mt-3 text-xs text-texto-2">{mockup.legenda}</p>
        </div>
      </div>
    </Secao>
  );
}
