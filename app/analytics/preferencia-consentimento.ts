// Escolha do visitante sobre cookies de medição (spec 001, ADR-004; DP-24: vale 6 meses).

export const CHAVE_CONSENTIMENTO = 'wabazsms_consentimento';
/** Versão do texto do banner: ao mudar o texto, suba a versão para perguntar de novo. */
export const VERSAO_CONSENTIMENTO = '2026-12-03';
export const VALIDADE_MESES = 6;

export interface PreferenciaConsentimento {
  medicao: boolean;
  versao: string;
  data: string;
}

function ehPreferencia(valor: unknown): valor is PreferenciaConsentimento {
  if (typeof valor !== 'object' || valor === null) return false;
  return (
    'medicao' in valor &&
    typeof valor.medicao === 'boolean' &&
    'versao' in valor &&
    typeof valor.versao === 'string' &&
    'data' in valor &&
    typeof valor.data === 'string'
  );
}

export function calcularVencimento(data: Date): Date {
  const vencimento = new Date(data.getTime());
  vencimento.setMonth(vencimento.getMonth() + VALIDADE_MESES);
  return vencimento;
}

function interpretar(bruto: string): unknown {
  try {
    return JSON.parse(bruto);
  } catch {
    // Valor corrompido conta como ausência de escolha: o banner volta a aparecer.
    return null;
  }
}

/** Lê a escolha válida; devolve null se não houver, se for de outra versão ou se venceu. */
export function lerPreferencia(
  armazenamento: Storage,
  agora: Date = new Date(),
): PreferenciaConsentimento | null {
  const bruto = armazenamento.getItem(CHAVE_CONSENTIMENTO);
  if (bruto === null) return null;
  const valor = interpretar(bruto);
  if (!ehPreferencia(valor) || valor.versao !== VERSAO_CONSENTIMENTO) return null;
  const data = new Date(valor.data);
  if (Number.isNaN(data.getTime()) || calcularVencimento(data) <= agora) return null;
  return valor;
}

export function gravarPreferencia(
  armazenamento: Storage,
  medicao: boolean,
  agora: Date = new Date(),
): PreferenciaConsentimento {
  const preferencia: PreferenciaConsentimento = {
    medicao,
    versao: VERSAO_CONSENTIMENTO,
    data: agora.toISOString(),
  };
  armazenamento.setItem(CHAVE_CONSENTIMENTO, JSON.stringify(preferencia));
  return preferencia;
}
