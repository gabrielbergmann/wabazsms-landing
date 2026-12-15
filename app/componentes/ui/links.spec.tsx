import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ChamadaCriarConta } from './chamada-criar-conta';
import { LinkEntrar } from './link-entrar';
import { LinkExterno } from './link-externo';

afterEach(() => {
  delete window.gtag;
});

// Impede a navegação do jsdom ao clicar no link (só o evento importa aqui).
const bloquearNavegacao = (evento: MouseEvent) => {
  evento.preventDefault();
};

describe('chamadas para o app', () => {
  it('"Criar conta" aponta para o cadastro do app e registra o evento com o local', async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    const aoClicar = vi.fn();
    render(<ChamadaCriarConta local="hero" comSeta aoClicar={aoClicar} />);
    const link = screen.getByRole('link', { name: 'Criar conta' });
    expect(link).toHaveAttribute('href', 'https://app.sms.cronn.dev/cadastro');
    expect(link).not.toHaveAttribute('target');

    link.addEventListener('click', bloquearNavegacao);
    await userEvent.click(link);
    expect(gtag).toHaveBeenCalledWith('event', 'clique_criar_conta', { local: 'hero' });
    expect(aoClicar).toHaveBeenCalledTimes(1);
  });

  it('"Entrar" aponta para o login do app e registra o evento', async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    render(<LinkEntrar local="cabecalho" />);
    const link = screen.getByRole('link', { name: 'Entrar' });
    expect(link).toHaveAttribute('href', 'https://app.sms.cronn.dev/entrar');
    link.addEventListener('click', bloquearNavegacao);
    await userEvent.click(link);
    expect(gtag).toHaveBeenCalledWith('event', 'clique_entrar', { local: 'cabecalho' });
  });

  it('link externo abre em outra aba com rel noopener noreferrer', () => {
    render(<LinkExterno href="https://exemplo.dev">Exemplo</LinkExterno>);
    const link = screen.getByRole('link', { name: 'Exemplo' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
