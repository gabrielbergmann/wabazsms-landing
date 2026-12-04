// Eventos de conversão do site (RF-SITE-03). Nunca enviar dado pessoal.

export type LocalCriarConta =
  | 'cabecalho'
  | 'menu_movel'
  | 'hero'
  | 'niveis'
  | 'pagina_niveis'
  | 'como_funciona'
  | 'chamada_final'
  | 'rodape';

export type LocalEntrar = 'cabecalho' | 'menu_movel' | 'chamada_final' | 'rodape';

interface EventosSite {
  clique_criar_conta: { local: LocalCriarConta };
  clique_entrar: { local: LocalEntrar };
}

/** Registra o evento só se a Google tag foi carregada (ou seja, depois do aceite). */
export function registrarEvento<Nome extends keyof EventosSite>(
  nome: Nome,
  parametros: EventosSite[Nome],
): void {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', nome, parametros);
}
