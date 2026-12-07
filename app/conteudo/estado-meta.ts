// Chave da copy V2.1 (copy2.md). Decide qual das duas versões dos textos de WABA e BMs vai ao ar:
//   false: versão (a), "em breve / quando a Meta aprovar".
//   true:  versão (b), direta ("o número entra cadastrado na sua BM").
// Decisão do time em 07/12/2026: a página apresenta a ativação na WABA e a gestão de BMs como
// disponíveis (`true`). Antes de publicar, confirme com o Gabriel e com o jurídico, porque a
// permissão `whatsapp_business_messaging` ainda depende do App Review da Meta e os recursos
// estão em rascunho (P31, P32). Para voltar ao texto com ressalva, troque para `false`.
// O `as boolean` é de propósito: sem ele o TypeScript fixa o tipo em `false` e deixa de checar o ramo (b).
export const metaAprovada = true as boolean;
