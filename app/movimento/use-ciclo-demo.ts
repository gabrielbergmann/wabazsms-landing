import { useCallback, useEffect, useState, useSyncExternalStore, type RefObject } from 'react';
import { assinarPreferenciaMovimento, prefereMenosMovimento } from './preferencia-movimento';

// Ciclo da demonstração do hero (spec 002, ADR-005): nível → número → SMS → código →
// ativação na WABA → concluído (número conectado na BM), com pausa manual, pausa fora da tela e quadro final com menos movimento.
// O ciclo abre no quadro final (número, código e cobrança à mostra) para o HTML pré-renderizado
// e a primeira olhada já mostrarem o resultado; depois da pausa dele, recomeça do nível.

export const ETAPAS_DEMO = [
  'nivel',
  'numero',
  'aguardando',
  'codigo',
  'ativando',
  'concluido',
] as const;
export type EtapaDemo = (typeof ETAPAS_DEMO)[number];

/** Duração de cada etapa, em segundos (um tique por segundo). */
export const DURACAO_ETAPAS: Readonly<Record<EtapaDemo, number>> = {
  nivel: 2,
  numero: 2,
  aguardando: 4,
  codigo: 2,
  ativando: 2,
  concluido: 5,
};

export interface EstadoDemo {
  indice: number;
  segundo: number;
}

export const ESTADO_INICIAL: EstadoDemo = { indice: 0, segundo: 0 };
export const ESTADO_FINAL: EstadoDemo = { indice: ETAPAS_DEMO.length - 1, segundo: 0 };

export function etapaDoEstado(estado: EstadoDemo): EtapaDemo {
  return ETAPAS_DEMO[estado.indice] ?? 'nivel';
}

/** Próximo tique: avança o segundo e, no fim da etapa, passa para a seguinte (em ciclo). */
export function avancarDemo(estado: EstadoDemo): EstadoDemo {
  const segundo = estado.segundo + 1;
  if (segundo < DURACAO_ETAPAS[etapaDoEstado(estado)]) return { ...estado, segundo };
  return { indice: (estado.indice + 1) % ETAPAS_DEMO.length, segundo: 0 };
}

/**
 * Segundos restantes da janela: corre do número até o código e para quando ele chega.
 * `escalaAguardando` acelera a espera pelo SMS (cada segundo da demo vale tantos segundos da
 * janela), para o relógio bater com os horários da linha do tempo.
 */
export function janelaRestante(
  estado: EstadoDemo,
  janelaSegundos: number,
  escalaAguardando = 1,
): number {
  const etapa = etapaDoEstado(estado);
  if (etapa === 'nivel') return janelaSegundos;
  if (etapa === 'numero') return janelaSegundos - estado.segundo;
  const antesDoSms = janelaSegundos - DURACAO_ETAPAS.numero;
  if (etapa === 'aguardando') return antesDoSms - Math.round(estado.segundo * escalaAguardando);
  return antesDoSms - Math.round(DURACAO_ETAPAS.aguardando * escalaAguardando);
}

export function formatarRelogio(segundos: number): string {
  const minutos = Math.floor(segundos / 60);
  return `${String(minutos).padStart(2, '0')}:${String(segundos % 60).padStart(2, '0')}`;
}

function assinarVisibilidade(avisar: () => void): () => void {
  document.addEventListener('visibilitychange', avisar);
  return () => {
    document.removeEventListener('visibilitychange', avisar);
  };
}

function abaEstaVisivel(): boolean {
  return document.visibilityState !== 'hidden';
}

interface CicloDemo {
  estado: EstadoDemo;
  etapa: EtapaDemo;
  pausado: boolean;
  estatico: boolean;
  alternarPausa: () => void;
}

/** Controla o ciclo; `alvo` é o elemento observado para pausar fora da tela. */
export function useCicloDemo(alvo: RefObject<HTMLElement | null>): CicloDemo {
  const [estado, setEstado] = useState<EstadoDemo>(ESTADO_FINAL);
  const [pausado, setPausado] = useState(false);
  const [naTela, setNaTela] = useState(true);
  const estatico = useSyncExternalStore(
    assinarPreferenciaMovimento,
    prefereMenosMovimento,
    () => false,
  );
  const abaVisivel = useSyncExternalStore(assinarVisibilidade, abaEstaVisivel, () => true);

  useEffect(() => {
    const elemento = alvo.current;
    if (elemento === null || typeof IntersectionObserver !== 'function') return;
    const observador = new IntersectionObserver(([entrada]) => {
      setNaTela(entrada?.isIntersecting ?? true);
    });
    observador.observe(elemento);
    return () => {
      observador.disconnect();
    };
  }, [alvo]);

  const ativo = !estatico && !pausado && naTela && abaVisivel;

  useEffect(() => {
    if (!ativo) return;
    const intervalo = window.setInterval(() => {
      setEstado(avancarDemo);
    }, 1000);
    return () => {
      window.clearInterval(intervalo);
    };
  }, [ativo]);

  const alternarPausa = useCallback(() => {
    setPausado((atual) => !atual);
  }, []);

  const exibido = estatico ? ESTADO_FINAL : estado;
  return { estado: exibido, etapa: etapaDoEstado(exibido), pausado, estatico, alternarPausa };
}
