// Números comerciais do site, em centavos quando são dinheiro (ADR-006 do produto).
// Fatos do PRD não têm marcação; valores provisórios das DPs e promessas têm
// "REVISAR ANTES DE PUBLICAR" e a mesma linha em CONTEUDO-A-REVISAR.md (spec 002, ADR-001).
import type { IdOpcaoDdd } from './tipos';

// REVISAR ANTES DE PUBLICAR: P34 — recarga mínima de R$ 20 (decisão do Miguel, 16/12/2026); o app ainda aceita a partir de R$ 10 (RF-CAR-02)
export const recargaPix = { minimoCentavos: 2000, maximoCentavos: 200000 } as const;

/** RF-LP-02: publicação da landing de verificação por 24, 48 ou 72 horas. */
export const planosLanding = [
  { horas: 24, precoCentavos: 1500 },
  { horas: 48, precoCentavos: 2000 },
  { horas: 72, precoCentavos: 2500 },
] as const;

/** RF-PED-10: pedidos em andamento por organização. */
export const pedidosSimultaneos = 30;

// REVISAR ANTES DE PUBLICAR: P35 — preço por número: R$ 20 com DDD aleatório e R$ 22 com DDD fixo (decisão do Miguel, 16/12/2026); o app ainda vende por nível e precisa usar os mesmos valores
export const precoDddCentavos: Readonly<Record<IdOpcaoDdd, number>> = {
  aleatorio: 2000,
  fixo: 2200,
};

/** Quantidade de números do exemplo de custo total da página de preços. */
export const quantidadeExemplo = 10;

// REVISAR ANTES DE PUBLICAR: P36 — bônus por depósito, por faixa do valor do Pix (proposta aprovada pelo Miguel em 16/12/2026); o app ainda não aplica
export const faixasBonusDeposito = [
  { minimoCentavos: 2000, percentual: 0 },
  { minimoCentavos: 10000, percentual: 10 },
  { minimoCentavos: 30000, percentual: 20 },
  { minimoCentavos: 100000, percentual: 33 },
] as const;

// REVISAR ANTES DE PUBLICAR: P37 — bônus de boas-vindas: R$ 10 no primeiro depósito a partir de R$ 20, válido por 7 dias, não acumula com o bônus por depósito; o app ainda não aplica
export const bonusBoasVindas = { valorCentavos: 1000, validadeDias: 7 } as const;

// REVISAR ANTES DE PUBLICAR: P38 — indicação: 10% de cada depósito do indicado por 90 dias, em crédito sem saque e sem teto; link, rastreio e crédito ainda não existem no app
export const indicacao = { percentual: 10, prazoDias: 90 } as const;

// REVISAR ANTES DE PUBLICAR: P05 — janela do pedido de 20 minutos do DP-02 (provisória e configurável)
export const janelaMinutos = 20;
