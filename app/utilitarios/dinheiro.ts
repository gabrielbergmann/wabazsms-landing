const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/**
 * Formata centavos inteiros em reais, por exemplo 1500 → "R$ 15,00".
 * O Intl separa "R$" do número com espaço não separável, o que evita quebra de linha no meio.
 */
export function formatarDinheiro(centavos: number): string {
  if (!Number.isInteger(centavos)) {
    throw new Error(`Valor em centavos deve ser inteiro: ${String(centavos)}`);
  }
  return formatador.format(centavos / 100);
}
