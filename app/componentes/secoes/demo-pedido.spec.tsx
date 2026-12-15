import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { conteudoInicio } from '~/conteudo/inicio';
import { DemoPedido } from './demo-pedido';

const { demo } = conteudoInicio;

function etapaAtual(): string | null {
  return screen.getByRole('img', { name: demo.rotulo }).getAttribute('data-etapa');
}

function avancar(segundos: number) {
  act(() => {
    vi.advanceTimersByTime(segundos * 1000);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(window, 'matchMedia');
});

describe('DemoPedido', () => {
  it('abre no quadro final e depois percorre as seis etapas em ordem', () => {
    render(<DemoPedido {...demo} />);
    expect(etapaAtual()).toBe('concluido');
    expect(screen.getByText(demo.concluido)).toBeInTheDocument();
    avancar(5);
    expect(etapaAtual()).toBe('nivel');
    avancar(2);
    expect(etapaAtual()).toBe('numero');
    avancar(2);
    expect(etapaAtual()).toBe('aguardando');
    expect(screen.getAllByText(/19:58/).length).toBeGreaterThan(0);
    avancar(4);
    expect(etapaAtual()).toBe('codigo');
    avancar(2);
    expect(etapaAtual()).toBe('ativando');
    expect(screen.getByText(demo.ativacao.ativando)).toBeInTheDocument();
    avancar(2);
    expect(etapaAtual()).toBe('concluido');
    expect(screen.getByText(demo.ativacao.sucesso)).toBeInTheDocument();
    avancar(5);
    expect(etapaAtual()).toBe('nivel');
  });

  it('pausa e retoma pelo botão', () => {
    render(<DemoPedido {...demo} />);
    act(() => {
      screen.getByRole('button', { name: demo.pausar }).click();
    });
    avancar(8);
    expect(etapaAtual()).toBe('concluido');
    act(() => {
      screen.getByRole('button', { name: demo.retomar }).click();
    });
    avancar(5);
    expect(etapaAtual()).toBe('nivel');
  });

  it('para de avançar fora da tela', () => {
    let avisar: (entradas: Partial<IntersectionObserverEntry>[]) => void = () => undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(retorno: typeof avisar) {
          avisar = retorno;
        }
        observe = vi.fn();
        disconnect = vi.fn();
      },
    );
    render(<DemoPedido {...demo} />);
    act(() => {
      avisar([{ isIntersecting: false }]);
    });
    avancar(8);
    expect(etapaAtual()).toBe('concluido');
  });

  it('com redução de movimento mostra o quadro final, parado e sem botão de pausa', () => {
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    render(<DemoPedido {...demo} />);
    expect(etapaAtual()).toBe('concluido');
    avancar(10);
    expect(etapaAtual()).toBe('concluido');
    expect(screen.queryByRole('button', { name: demo.pausar })).not.toBeInTheDocument();
  });
});
