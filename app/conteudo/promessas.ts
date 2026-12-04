// Frases de promessa usadas em mais de uma página: marcadas uma vez aqui e reutilizadas
// (spec 002, ADR-001). Cada uma tem a mesma linha em CONTEUDO-A-REVISAR.md.

export const promessas = {
  // REVISAR ANTES DE PUBLICAR: P01 — tempo até o código não é medido nem garantido pelo PRD; depende do fornecedor e da Meta
  codigoEmSegundos: 'Código na tela em segundos',
  // REVISAR ANTES DE PUBLICAR: P06 — o PRD não diz que criar conta é gratuito (só fala de carteira pré-paga)
  contaGratis: 'Criar conta é grátis',
  // REVISAR ANTES DE PUBLICAR: P07 — o PRD não fala de mensalidade; confirmar que não haverá plano ou taxa fixa
  semMensalidade: 'Sem mensalidade',
  // REVISAR ANTES DE PUBLICAR: P08 — slogan de garantia; a regra é a do RF-PED-05 (reserva liberada sem código na janela), revisar a redação com o jurídico
  semCodigoSemCobranca: 'Sem código, sem cobrança',
  // REVISAR ANTES DE PUBLICAR: P09 — garantia em forma de slogan (RF-PED-05 e RF-PED-07); revisar a redação com o jurídico
  codigoOuReserva: 'Código entregue ou reserva devolvida',
} as const;
