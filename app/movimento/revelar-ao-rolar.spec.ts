import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { iniciarRevelarAoRolar } from './revelar-ao-rolar';

type Retorno = (entradas: Partial<IntersectionObserverEntry>[]) => void;

let retorno: Retorno = () => undefined;
const observar = vi.fn();
const desobservar = vi.fn();
const desconectar = vi.fn();

class ObservadorFalso {
  constructor(callback: Retorno) {
    retorno = callback;
  }
  observe = observar;
  unobserve = desobservar;
  disconnect = desconectar;
}

function bloco(topo: number): HTMLElement {
  const elemento = document.createElement('div');
  elemento.dataset.revelar = '';
  elemento.getBoundingClientRect = () => ({ top: topo }) as DOMRect;
  document.body.append(elemento);
  return elemento;
}

function simularMenosMovimento(ativo: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({ matches: ativo });
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('IntersectionObserver', ObservadorFalso);
  simularMenosMovimento(false);
  vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('iniciarRevelarAoRolar', () => {
  it('oculta só os blocos abaixo da dobra e revela cada um uma vez', () => {
    const acima = bloco(100);
    const abaixo = bloco(1200);
    iniciarRevelarAoRolar();
    expect(acima.dataset.revelar).toBe('');
    expect(abaixo.dataset.revelar).toBe('oculto');
    expect(observar).toHaveBeenCalledWith(abaixo);

    retorno([{ target: abaixo, isIntersecting: false }]);
    expect(abaixo.dataset.revelar).toBe('oculto');
    retorno([{ target: abaixo, isIntersecting: true }]);
    expect(abaixo.dataset.revelar).toBe('visivel');
    expect(desobservar).toHaveBeenCalledWith(abaixo);
  });

  it('ao desligar, não deixa nada oculto', () => {
    const abaixo = bloco(1200);
    const desligar = iniciarRevelarAoRolar();
    desligar();
    expect(desconectar).toHaveBeenCalled();
    expect(abaixo.dataset.revelar).toBe('visivel');
  });

  it('não faz nada com redução de movimento', () => {
    simularMenosMovimento(true);
    const abaixo = bloco(1200);
    iniciarRevelarAoRolar()();
    expect(abaixo.dataset.revelar).toBe('');
    expect(observar).not.toHaveBeenCalled();
  });

  it('não faz nada sem IntersectionObserver nem sem blocos', () => {
    iniciarRevelarAoRolar()();
    expect(observar).not.toHaveBeenCalled();
    vi.stubGlobal('IntersectionObserver', undefined);
    const abaixo = bloco(1200);
    iniciarRevelarAoRolar()();
    expect(abaixo.dataset.revelar).toBe('');
  });
});
