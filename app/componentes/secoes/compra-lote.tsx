import { Check, Layers, LoaderCircle, Pause, Play, RotateCcw } from 'lucide-react';
import { useRef } from 'react';
import { MolduraJanela } from '~/componentes/ui/moldura-janela';
import { Secao } from '~/componentes/ui/secao';
import { SeloSecao } from '~/componentes/ui/selo-secao';
import type { conteudoCompraLote } from '~/conteudo/produto';
import { statusDaLinha, useCicloLote, type StatusLote } from '~/movimento/use-ciclo-lote';

type Propriedades = typeof conteudoCompraLote;

// Selo de cada status, como no app (classes inteiras, sem estilo inline).
const classesStatus: Readonly<Record<StatusLote, string>> = {
  buscando: 'bg-superficie-3 text-texto-2',
  aguardando: 'bg-alerta-suave text-alerta',
  codigo: 'bg-destaque-suave text-destaque-forte',
  ativando: 'bg-destaque-suave text-destaque-forte',
  conectado: 'bg-acento text-branco',
  devolvido: 'bg-superficie-3 text-texto-2',
};

function IconeStatus({ status }: { status: StatusLote }) {
  if (status === 'conectado') return <Check className="size-3" strokeWidth={3} />;
  if (status === 'devolvido') return <RotateCcw className="size-3" strokeWidth={2.5} />;
  if (status === 'codigo') return <Check className="size-3" strokeWidth={3} />;
  return <LoaderCircle className="size-3 motion-safe:animate-spin" strokeWidth={2.5} />;
}

const gradeLinha =
  'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)_9.5rem] sm:gap-3';

/** Lançamento: comprar e ativar N números de uma vez, cada um com o seu status. */
export function CompraLote({ selo, titulo, texto, itens, limite, mockup }: Propriedades) {
  const alvo = useRef<HTMLDivElement>(null);
  const { tique, pausado, estatico, alternarPausa } = useCicloLote(alvo, mockup.linhas);
  const status = mockup.linhas.map((linha) => statusDaLinha(tique, linha));
  const finalizados = status.filter((item) => item === 'conectado' || item === 'devolvido').length;
  const total = mockup.linhas.length;

  return (
    <Secao rotuloId="titulo-lote" id="compra-lote" fundo="superficie">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div data-revelar="">
          <SeloSecao>{selo}</SeloSecao>
          <h2 id="titulo-lote" className="titulo-secao text-[2.1rem] sm:text-5xl">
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
          <p className="mt-6 text-sm text-texto-2">{limite}</p>
        </div>

        <figure data-revelar="" ref={alvo}>
          <div role="img" aria-label={mockup.rotulo}>
            <MolduraJanela endereco={mockup.endereco}>
              <div aria-hidden="true" className="p-4 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-padrao bg-destaque-suave text-destaque-forte">
                      <Layers className="size-4" strokeWidth={2.25} />
                    </span>
                    <div>
                      <p className="text-base font-semibold tracking-tight">{mockup.titulo}</p>
                      <p className="text-xs text-texto-2">{mockup.resumo}</p>
                    </div>
                  </div>
                  <p className="dado text-right text-sm font-semibold">
                    {finalizados}/{total}
                    <span className="block text-[11px] font-normal text-texto-2">
                      {mockup.rotuloProgresso}
                    </span>
                  </p>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-superficie-3">
                  <div
                    className={`h-full rounded-full bg-acento transition-[width] duration-500 ${larguraProgresso(finalizados, total)}`}
                  />
                </div>

                <div
                  className={`${gradeLinha} mt-5 border-b border-borda pb-2 text-[11px] font-medium text-texto-2`}
                >
                  <span>{mockup.colunas.numero}</span>
                  <span className="hidden sm:block">{mockup.colunas.waba}</span>
                  <span className="text-right sm:text-left">{mockup.colunas.status}</span>
                </div>
                <ul data-cascata="" className="divide-y divide-borda">
                  {mockup.linhas.map((linha, posicao) => {
                    const atual = status[posicao] ?? 'buscando';
                    return (
                      <li key={linha.numero} className={`${gradeLinha} py-2 text-[13px]`}>
                        <span className="min-w-0">
                          <span className="dado block truncate font-semibold">
                            {atual === 'buscando' ? '+55 ●● ●●●●●-●●●●' : linha.numero}
                          </span>
                          <span className="block truncate text-[11px] text-texto-2 sm:hidden">
                            {linha.waba}
                          </span>
                        </span>
                        <span className="hidden truncate text-texto-2 sm:block">{linha.waba}</span>
                        <span
                          key={atual}
                          className={`pulso inline-flex w-fit items-center gap-1 justify-self-end rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors duration-500 sm:justify-self-start ${classesStatus[atual]}`}
                        >
                          <IconeStatus status={atual} />
                          {mockup.status[atual]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </MolduraJanela>
          </div>
          <figcaption className="mt-3 flex items-center justify-center gap-3 text-xs text-texto-2">
            {mockup.legenda}
            {estatico ? null : (
              <button
                type="button"
                onClick={alternarPausa}
                className="inline-flex items-center gap-1 rounded-full border border-borda px-2.5 py-1 font-semibold text-texto hover:border-borda-forte"
              >
                {pausado ? (
                  <Play aria-hidden="true" className="size-3" />
                ) : (
                  <Pause aria-hidden="true" className="size-3" />
                )}
                {pausado ? mockup.retomar : mockup.pausar}
              </button>
            )}
          </figcaption>
        </figure>
      </div>
    </Secao>
  );
}

// Larguras da barra em classes inteiras (o projeto não usa estilo inline: CSP sem 'unsafe-inline').
const LARGURAS = [
  'w-0',
  'w-[10%]',
  'w-[20%]',
  'w-[30%]',
  'w-[40%]',
  'w-[50%]',
  'w-[60%]',
  'w-[70%]',
  'w-[80%]',
  'w-[90%]',
  'w-full',
] as const;

function larguraProgresso(feitos: number, total: number): string {
  return LARGURAS[Math.round((feitos / total) * 10)] ?? 'w-full';
}
