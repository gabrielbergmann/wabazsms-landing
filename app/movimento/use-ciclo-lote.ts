import { useCallback, useEffect, useState, useSyncExternalStore, type RefObject } from 'react';
import { assinarPreferenciaMovimento, prefereMenosMovimento } from './preferencia-movimento';

// Ciclo da demonstração da compra em lote: cada número do lote anda sozinho pelas etapas
// (busca → aguarda o código → código → ativação na WABA → conectado), em ritmos diferentes, e um
// deles termina com a reserva devolvida. Abre no quadro final para o HTML pré-renderizado e quem
// pede menos movimento verem o resultado; pausa fora da tela, com a aba oculta ou pelo botão.

export const STATUS_LOTE = [
  'buscando',
  'aguardando',
  'codigo',
  'ativando',
  'conectado',
  'devolvido',
] as const;
export type StatusLote = (typeof STATUS_LOTE)[number];

export interface RitmoLinha {
  /** Tique em que a linha começa. */
  inicio: number;
  /** Tiques esperando o código. */
  espera: number;
  /** A linha não recebe o código e termina com a reserva devolvida. */
  semCodigo?: boolean;
}

const DURACAO_BUSCA = 1;
const DURACAO_CODIGO = 1;
const DURACAO_ATIVACAO = 2;
/** Tiques parados no quadro final antes de recomeçar. */
const PAUSA_FINAL = 6;

/** Status de uma linha no tique informado. */
export function statusDaLinha(tique: number, ritmo: RitmoLinha): StatusLote {
  const t = tique - ritmo.inicio;
  if (t < DURACAO_BUSCA) return 'buscando';
  if (t < DURACAO_BUSCA + ritmo.espera) return 'aguardando';
  if (ritmo.semCodigo === true) return 'devolvido';
  if (t < DURACAO_BUSCA + ritmo.espera + DURACAO_CODIGO) return 'codigo';
  if (t < DURACAO_BUSCA + ritmo.espera + DURACAO_CODIGO + DURACAO_ATIVACAO) return 'ativando';
  return 'conectado';
}

/** Tique em que a última linha termina. */
export function fimDoLote(ritmos: readonly RitmoLinha[]): number {
  return Math.max(
    ...ritmos.map(
      (ritmo) =>
        ritmo.inicio +
        DURACAO_BUSCA +
        ritmo.espera +
        (ritmo.semCodigo === true ? 0 : DURACAO_CODIGO + DURACAO_ATIVACAO),
    ),
  );
}

/** Próximo tique, em ciclo: depois do fim e da pausa final, volta ao começo. */
export function avancarLote(tique: number, ritmos: readonly RitmoLinha[]): number {
  return tique >= fimDoLote(ritmos) + PAUSA_FINAL ? 0 : tique + 1;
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

interface CicloLote {
  tique: number;
  pausado: boolean;
  estatico: boolean;
  alternarPausa: () => void;
}

/** Controla o ciclo do lote; `alvo` é o elemento observado para pausar fora da tela. */
export function useCicloLote(
  alvo: RefObject<HTMLElement | null>,
  ritmos: readonly RitmoLinha[],
): CicloLote {
  const final = fimDoLote(ritmos);
  const [tique, setTique] = useState(final);
  const [pausado, setPausado] = useState(false);
  const [naTela, setNaTela] = useState(false);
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
      const visivel = entrada?.isIntersecting ?? false;
      setNaTela(visivel);
      // Ao entrar na tela pela primeira vez, o lote começa do zero para ser visto rodando.
      if (visivel) setTique((atual) => (atual === final ? 0 : atual));
    });
    observador.observe(elemento);
    return () => {
      observador.disconnect();
    };
  }, [alvo, final]);

  const ativo = !estatico && !pausado && naTela && abaVisivel;

  useEffect(() => {
    if (!ativo) return;
    const intervalo = window.setInterval(() => {
      setTique((atual) => avancarLote(atual, ritmos));
    }, 750);
    return () => {
      window.clearInterval(intervalo);
    };
  }, [ativo, ritmos]);

  const alternarPausa = useCallback(() => {
    setPausado((atual) => !atual);
  }, []);

  return { tique: estatico ? final : tique, pausado, estatico, alternarPausa };
}
