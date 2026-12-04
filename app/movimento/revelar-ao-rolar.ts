import { prefereMenosMovimento } from './preferencia-movimento';

// Revelar ao rolar (spec 002, ADR-004). O HTML sai com tudo visível; depois da hidratação,
// só os blocos abaixo da dobra são ocultados e revelados uma vez ao entrar na tela.

const SELETOR = '[data-revelar]';
const MARGEM_INFERIOR = '0px 0px -8% 0px';

/** Liga o revelar nos blocos `[data-revelar]` da raiz; devolve a função que desliga. */
export function iniciarRevelarAoRolar(raiz: ParentNode = document): () => void {
  if (prefereMenosMovimento() || typeof IntersectionObserver !== 'function') {
    return () => undefined;
  }
  const alturaJanela = window.innerHeight;
  const blocos = [...raiz.querySelectorAll<HTMLElement>(SELETOR)].filter(
    (bloco) => bloco.dataset.revelar === '' && bloco.getBoundingClientRect().top > alturaJanela,
  );
  if (blocos.length === 0) return () => undefined;

  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        const bloco = entrada.target;
        if (!entrada.isIntersecting || !(bloco instanceof HTMLElement)) continue;
        bloco.dataset.revelar = 'visivel';
        observador.unobserve(bloco);
      }
    },
    { rootMargin: MARGEM_INFERIOR },
  );

  for (const bloco of blocos) {
    bloco.dataset.revelar = 'oculto';
    observador.observe(bloco);
  }

  return () => {
    observador.disconnect();
    // Ao sair da página, nada fica escondido.
    for (const bloco of blocos) {
      if (bloco.dataset.revelar === 'oculto') bloco.dataset.revelar = 'visivel';
    }
  };
}
