// Números comerciais do site, em centavos quando são dinheiro (ADR-006 do produto).
// Fatos do PRD não têm marcação; valores provisórios das DPs e promessas têm
// "REVISAR ANTES DE PUBLICAR" e a mesma linha em CONTEUDO-A-REVISAR.md (spec 002, ADR-001).
import type { IdNivel } from './tipos';

/** RF-CAR-02: recarga por Pix entre R$ 10,00 e R$ 2.000,00. */
export const recargaPix = { minimoCentavos: 1000, maximoCentavos: 200000 } as const;

/** RF-LP-02: publicação da landing de verificação por 24, 48 ou 72 horas. */
export const planosLanding = [
  { horas: 24, precoCentavos: 1500 },
  { horas: 48, precoCentavos: 2000 },
  { horas: 72, precoCentavos: 2500 },
] as const;

/** RF-PED-10: pedidos em andamento por organização. */
export const pedidosSimultaneos = 30;

// REVISAR ANTES DE PUBLICAR: P02 — quatro fornecedores no roteamento (PRD, Escopo); a OnlineSim ainda depende de confirmação (Riscos do PRD)
export const fornecedoresRoteados = 4;

// REVISAR ANTES DE PUBLICAR: P03 — preços de exemplo do DP-01, não são preço comercial; o preço real é o do painel do Super Admin
export const precoNiveisCentavos: Readonly<Record<IdNivel, number>> = {
  bronze: 900,
  silver: 1300,
  gold: 1900,
};

// REVISAR ANTES DE PUBLICAR: P04 — tentativas por nível do DP-02 (provisórias e configuráveis)
export const tentativasPorNivel: Readonly<Record<IdNivel, number>> = {
  bronze: 1,
  silver: 2,
  gold: 3,
};

// REVISAR ANTES DE PUBLICAR: P05 — janela do pedido de 20 minutos do DP-02 (provisória e configurável)
export const janelaMinutos = 20;
