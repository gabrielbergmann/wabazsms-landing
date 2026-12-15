import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { createRoutesStub } from 'react-router';
import { ID_SCRIPT_GA4 } from '~/analytics/carregar-ga4';
import { ID_SCRIPT_GTM } from '~/analytics/carregar-gtm';
import { reiniciarLojaConsentimento } from '~/analytics/loja-consentimento';
import {
  CHAVE_CONSENTIMENTO,
  VERSAO_CONSENTIMENTO,
  gravarPreferencia,
} from '~/analytics/preferencia-consentimento';
import { Rodape } from '~/componentes/layout/rodape';
import { ProvedorConsentimento } from './provedor-consentimento';

const ID = 'G-TESTE1234';

function renderizar(idGa4: string | null, idGtm: string | null = null) {
  const Stub = createRoutesStub([
    {
      path: '/',
      Component: () => (
        <ProvedorConsentimento idGa4={idGa4} idGtm={idGtm}>
          <Rodape />
        </ProvedorConsentimento>
      ),
    },
  ]);
  return render(<Stub />);
}

const scriptGa4 = () => document.getElementById(ID_SCRIPT_GA4);
const scriptGtm = () => document.getElementById(ID_SCRIPT_GTM);

afterEach(() => {
  scriptGa4()?.remove();
  scriptGtm()?.remove();
  delete window.gtag;
  delete window.dataLayer;
  reiniciarLojaConsentimento();
});

describe('ProvedorConsentimento', () => {
  it('sem ID do GA4 não mostra banner, nem link de preferências, nem carrega script', () => {
    renderizar(null);
    expect(screen.queryByRole('region', { name: 'Cookies e privacidade' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Preferências de cookies' })).toBeNull();
    expect(scriptGa4()).toBeNull();
  });

  it('sem escolha mostra o banner com as três ações e não carrega o GA4', () => {
    renderizar(ID);
    const banner = screen.getByRole('region', { name: 'Cookies e privacidade' });
    for (const nome of ['Aceitar', 'Recusar', 'Preferências']) {
      expect(within(banner).getByRole('button', { name: nome })).toBeInTheDocument();
    }
    expect(within(banner).getByRole('link', { name: 'Política de Privacidade' })).toHaveAttribute(
      'href',
      '/privacidade',
    );
    expect(scriptGa4()).toBeNull();
  });

  it('aceitar grava a escolha, fecha o banner e carrega o GA4 uma vez', async () => {
    const usuario = userEvent.setup();
    renderizar(ID);
    await usuario.click(screen.getByRole('button', { name: 'Aceitar' }));

    expect(screen.queryByRole('region', { name: 'Cookies e privacidade' })).toBeNull();
    expect(document.querySelectorAll(`#${ID_SCRIPT_GA4}`)).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem(CHAVE_CONSENTIMENTO) ?? '{}')).toMatchObject({
      medicao: true,
      versao: VERSAO_CONSENTIMENTO,
    });
  });

  it('com GTM, mostra o banner e só carrega o contêiner (sem o gtag direto) depois do aceite', async () => {
    const usuario = userEvent.setup();
    renderizar(ID, 'GTM-TESTE123');
    expect(scriptGtm()).toBeNull();
    await usuario.click(screen.getByRole('button', { name: 'Aceitar' }));
    expect(document.querySelectorAll(`#${ID_SCRIPT_GTM}`)).toHaveLength(1);
    expect(scriptGa4()).toBeNull();
  });

  it('recusar grava a recusa e não carrega o GA4', async () => {
    const usuario = userEvent.setup();
    renderizar(ID);
    await usuario.click(screen.getByRole('button', { name: 'Recusar' }));

    expect(screen.queryByRole('region', { name: 'Cookies e privacidade' })).toBeNull();
    expect(scriptGa4()).toBeNull();
    expect(JSON.parse(localStorage.getItem(CHAVE_CONSENTIMENTO) ?? '{}')).toMatchObject({
      medicao: false,
    });
  });

  it('nas preferências, a medição começa desmarcada e salvar respeita a escolha', async () => {
    const usuario = userEvent.setup();
    renderizar(ID);
    await usuario.click(screen.getByRole('button', { name: 'Preferências' }));

    const medicao = screen.getByRole('checkbox', { name: /Medição/ });
    expect(medicao).not.toBeChecked();
    expect(screen.getByRole('checkbox', { name: /Necessários/ })).toBeDisabled();

    await usuario.click(screen.getByRole('button', { name: 'Voltar' }));
    expect(screen.getByRole('button', { name: 'Aceitar' })).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Preferências' }));
    await usuario.click(screen.getByRole('checkbox', { name: /Medição/ }));
    await usuario.click(screen.getByRole('button', { name: 'Salvar escolha' }));
    expect(scriptGa4()).not.toBeNull();
  });

  it('com escolha válida de aceite carrega o GA4 sem mostrar o banner', () => {
    gravarPreferencia(localStorage, true);
    renderizar(ID);
    expect(screen.queryByRole('region', { name: 'Cookies e privacidade' })).toBeNull();
    expect(scriptGa4()).not.toBeNull();
  });

  it('o rodapé reabre as preferências e revogar o aceite apaga os cookies do GA4', async () => {
    gravarPreferencia(localStorage, true);
    const usuario = userEvent.setup();
    renderizar(ID);
    document.cookie = '_ga=GA1.1.1; path=/';

    await usuario.click(screen.getByRole('button', { name: 'Preferências de cookies' }));
    const regiao = screen.getByRole('region', { name: 'Cookies e privacidade' });
    expect(regiao).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cookies e privacidade' })).toHaveFocus();

    const medicao = screen.getByRole('checkbox', { name: /Medição/ });
    expect(medicao).toBeChecked();
    await usuario.click(medicao);
    await usuario.click(screen.getByRole('button', { name: 'Salvar escolha' }));

    expect(document.cookie).not.toContain('_ga=');
    expect(window.gtag).toBeUndefined();
    expect(JSON.parse(localStorage.getItem(CHAVE_CONSENTIMENTO) ?? '{}')).toMatchObject({
      medicao: false,
    });
  });

  it('cancelar as preferências abertas pelo rodapé mantém a escolha', async () => {
    gravarPreferencia(localStorage, false);
    const usuario = userEvent.setup();
    renderizar(ID);
    await usuario.click(screen.getByRole('button', { name: 'Preferências de cookies' }));
    await usuario.click(screen.getByRole('button', { name: 'Voltar' }));
    expect(screen.queryByRole('region', { name: 'Cookies e privacidade' })).toBeNull();
    await act(() => Promise.resolve());
    expect(scriptGa4()).toBeNull();
  });
});
