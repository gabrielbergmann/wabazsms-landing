import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';
import { createRoutesStub } from 'react-router';
import { describe, expect, it } from 'vitest';
import LayoutSite from '~/componentes/layout/layout-site';
import { conteudoGlobal } from '~/conteudo/global';
import { perguntasResumo, todasPerguntas } from '~/conteudo/perguntas-frequentes';
import PaginaComoFunciona from './como-funciona';
import PaginaInicio from './inicio';
import PaginaNaoEncontrada from './nao-encontrada';
import PaginaPerguntasFrequentes from './perguntas-frequentes';
import PaginaPrecos from './precos';
import PaginaPrivacidade from './privacidade';
import PaginaQualquerOutra from './qualquer-outra';
import PaginaTermos from './termos';

const paginas: [string, ComponentType][] = [
  ['/', PaginaInicio],
  ['/como-funciona', PaginaComoFunciona],
  ['/precos', PaginaPrecos],
  ['/perguntas-frequentes', PaginaPerguntasFrequentes],
  ['/termos', PaginaTermos],
  ['/privacidade', PaginaPrivacidade],
  ['/404', PaginaNaoEncontrada],
];

function renderizarEm(caminho: string) {
  const Stub = createRoutesStub([
    {
      Component: LayoutSite,
      children: [
        ...paginas.map(([path, Component]) => ({ path, Component })),
        { path: '*', Component: PaginaQualquerOutra },
      ],
    },
  ]);
  return render(<Stub initialEntries={[caminho]} />);
}

const textoDaPagina = () => document.body.textContent;

describe.each(paginas)('página %s', (caminho) => {
  it('tem um único h1 e as chamadas para o app no cabeçalho', () => {
    renderizarEm(caminho);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const cabecalho = screen.getByRole('banner');
    expect(within(cabecalho).getAllByRole('link', { name: 'Criar conta' })[0]).toHaveAttribute(
      'href',
      'https://app.sms.cronn.dev/cadastro',
    );
    expect(within(cabecalho).getAllByRole('link', { name: 'Entrar' })[0]).toHaveAttribute(
      'href',
      'https://app.sms.cronn.dev/entrar',
    );
  });
});

describe('conteúdo das páginas', () => {
  it('Início abre com a integração com a WABA no h1, na ordem da copy V2.1', () => {
    renderizarEm('/');
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Número virtual para WhatsApp, ativado direto na sua WABA.');
    expect(h1).toHaveTextContent('Sem copiar e colar código.');
    const ids = [...document.querySelectorAll('main section[aria-labelledby]')].map((secao) =>
      secao.getAttribute('aria-labelledby'),
    );
    expect(ids).toEqual([
      'titulo-hero',
      'titulo-fatos',
      'titulo-jeito-antigo',
      'titulo-ativacao-waba',
      'titulo-lote',
      'titulo-bms',
      'titulo-precos',
      'titulo-indicacao',
      'titulo-valor',
      'titulo-regras',
      'titulo-carteira-acesso',
      'titulo-perguntas',
      'titulo-landing',
      'titulo-chamada-final',
    ]);
    const hero = document.querySelector('section[aria-labelledby="titulo-hero"]');
    expect(
      within(hero as HTMLElement).getByRole('link', { name: 'Ver como funciona' }),
    ).toHaveAttribute('href', '/como-funciona');
  });

  it('Início mostra os preços por DDD, BMs, regras e perguntas de objeção', () => {
    renderizarEm('/');
    const texto = textoDaPagina().replace(/\s/g, ' ');
    // Os preços provisórios antigos por nível não aparecem mais.
    for (const preco of ['R$ 9,00', 'R$ 13,00', 'R$ 19,00']) {
      expect(texto).not.toContain(preco);
    }
    expect(texto).toContain('R$ 20,00');
    expect(texto).toContain('R$ 22,00');
    expect(texto).toContain('A aprovação é decisão da Meta e não é garantida.');
    // Landing de verificação e API seguem como "em breve"; a ativação na WABA e as BMs não.
    expect(screen.getByText('Em breve · verificação da empresa')).toBeInTheDocument();
    expect(screen.queryByText(/depende da aprovação da Meta/)).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Painel das suas BMs/ }),
    ).toBeInTheDocument();
    expect(texto).toContain(conteudoGlobal.avisoPreco.replace(/\s/g, ' '));
    expect(texto).toContain('Código entregue é venda concluída.');
    expect(texto).toContain('não é devolvido em dinheiro');
    for (const pergunta of perguntasResumo) expect(texto).toContain(pergunta.pergunta);
    for (const opcao of ['DDD aleatório', 'DDD fixo']) {
      expect(screen.getByRole('heading', { level: 3, name: opcao })).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: 'Ver preços, bônus e indicação' })).toHaveAttribute(
      'href',
      '/precos',
    );
  });

  it('Início mostra a indicação com o simulador, que recalcula o crédito', () => {
    renderizarEm('/');
    const secao = screen.getByRole('region', { name: /Indique quem opera BM/ });
    const textoSecao = () => secao.textContent.replace(/\s/g, ' ');
    // 10 pessoas × R$ 500,00 × 10% × 3 meses.
    expect(textoSecao()).toContain('R$ 1.500,00');
    expect(textoSecao()).toContain('75 números');
    const pessoas = within(secao).getByLabelText('Pessoas que você indica');
    // O jsdom não move controle deslizante pelo teclado: o valor muda pelo evento de mudança.
    fireEvent.change(pessoas, { target: { value: '11' } });
    expect(textoSecao()).toContain('R$ 1.650,00');
    expect(within(secao).getByRole('link', { name: /Ver as regras da indicação/ })).toHaveAttribute(
      'href',
      '/precos#indicacao',
    );
  });

  it('Como funciona mostra a landing de verificação com prazos e o aviso da Meta', () => {
    renderizarEm('/como-funciona');
    const texto = textoDaPagina().replace(/\s/g, ' ');
    for (const prazo of ['24 horas', '48 horas', '72 horas']) expect(texto).toContain(prazo);
    expect(texto).toContain('A aprovação é decisão da Meta e não é garantida.');
  });

  it('Preços mostra as duas opções, a tabela de bônus, o exemplo e a indicação', () => {
    renderizarEm('/precos');
    const texto = textoDaPagina().replace(/\s/g, ' ');
    expect(texto).toContain('R$ 20,00');
    expect(texto).toContain('R$ 22,00');
    expect(texto).toContain('Recarga mínima de R$ 20,00 por Pix');
    expect(texto).toContain('saldo sem validade');
    const tabela = screen.getByRole('table', {
      name: 'Bônus por faixa de depósito e preço real de cada número com o bônus',
    });
    expect(within(tabela).getAllByRole('row')).toHaveLength(5);
    expect(texto).toContain('R$ 1.000,00 viram R$ 1.330,00');
    expect(texto).toContain('R$ 15,04');
    expect(texto).toContain('10 × DDD aleatório');
    expect(texto).toContain('R$ 200,00');
    expect(document.getElementById('indicacao')).not.toBeNull();
    expect(texto).toContain('Não pode ser sacado');
    expect(texto).not.toContain('[PLACEHOLDER]');
  });

  it('cada "Criar conta" fora do cabeçalho aponta para o cadastro', () => {
    renderizarEm('/como-funciona');
    const links = screen.getAllByRole('link', { name: 'Criar conta' });
    expect(links.length).toBeGreaterThan(2);
    for (const link of links) {
      expect(link).toHaveAttribute('href', 'https://app.sms.cronn.dev/cadastro');
    }
  });

  it('Perguntas frequentes mostra todas as perguntas', () => {
    renderizarEm('/perguntas-frequentes');
    for (const item of todasPerguntas) expect(textoDaPagina()).toContain(item.pergunta);
  });

  it.each(['/termos', '/privacidade'])('%s identifica a Cronn e não é rascunho', (caminho) => {
    renderizarEm(caminho);
    const texto = textoDaPagina();
    expect(texto).toContain('Cronn Tecnologia Ltda, CNPJ 67.080.512/0001-86');
    expect(texto).toContain('contato.cronn@gmail.com');
    expect(texto).not.toMatch(/rascunho/i);
  });

  it('Privacidade explica como pedir a exclusão dos dados', () => {
    renderizarEm('/privacidade');
    expect(
      screen.getByRole('heading', { name: '10. Como pedir a exclusão dos seus dados' }),
    ).toBeInTheDocument();
  });

  it('Termos cobrem saldo sem devolução e código entregue como venda concluída', () => {
    renderizarEm('/termos');
    const texto = textoDaPagina();
    expect(texto).toContain('O saldo não expira.');
    expect(texto).toContain('O saldo não é devolvido em dinheiro.');
    expect(texto).toContain('Código entregue é venda concluída');
  });

  it('Privacidade cobre a retenção do RNF-09', () => {
    renderizarEm('/privacidade');
    const texto = textoDaPagina();
    expect(texto).toContain('30 dias após o recebimento');
    expect(texto).toContain('Registros de acesso: 6 meses');
    expect(texto).toContain('Registros financeiros: 5 anos');
  });

  it('caminho desconhecido mostra a página não encontrada com volta ao início', () => {
    renderizarEm('/nao-existe');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Página não encontrada' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', '/');
  });
});

describe('menu móvel', () => {
  it('abre e fecha pelo botão e fecha ao navegar', async () => {
    const usuario = userEvent.setup();
    renderizarEm('/');
    const botao = screen.getByRole('button', { name: 'Abrir menu' });
    expect(botao).toHaveAttribute('aria-expanded', 'false');

    await usuario.click(botao);
    const fechar = screen.getByRole('button', { name: 'Fechar menu' });
    expect(fechar).toHaveAttribute('aria-expanded', 'true');
    const menu = document.getElementById(fechar.getAttribute('aria-controls') ?? '');
    expect(menu).toBeVisible();

    await usuario.click(within(menu ?? document.body).getByRole('link', { name: 'Preços' }));
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Preço do número virtual para WhatsApp.',
    );
  });

  it('fecha com Esc', async () => {
    const usuario = userEvent.setup();
    renderizarEm('/');
    await usuario.click(screen.getByRole('button', { name: 'Abrir menu' }));
    expect(screen.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    await usuario.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
