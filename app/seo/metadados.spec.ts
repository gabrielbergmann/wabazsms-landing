import { describe, expect, it } from 'vitest';
import { configSite } from './config';
import { montarMeta } from './metadados';

const config = { ...configSite, urlBase: 'https://sms.exemplo.dev' };

describe('montarMeta', () => {
  const meta = montarMeta(
    { titulo: 'Preços', descricao: 'Compare os preços.', caminho: '/precos' },
    config,
  );

  it('gera título com o nome do site e descrição', () => {
    expect(meta).toContainEqual({ title: 'Preços | WabazSMS' });
    expect(meta).toContainEqual({ name: 'description', content: 'Compare os preços.' });
  });

  it('gera canônica absoluta e Open Graph completo', () => {
    expect(meta).toContainEqual({
      tagName: 'link',
      rel: 'canonical',
      href: 'https://sms.exemplo.dev/precos',
    });
    expect(meta).toContainEqual({ property: 'og:url', content: 'https://sms.exemplo.dev/precos' });
    expect(meta).toContainEqual({
      property: 'og:image',
      content: 'https://sms.exemplo.dev/og-inicio.png',
    });
    expect(meta).toContainEqual({ property: 'og:locale', content: 'pt_BR' });
    expect(meta).toContainEqual({ name: 'twitter:card', content: 'summary_large_image' });
  });

  it('não marca noindex por padrão', () => {
    expect(meta).not.toContainEqual({ name: 'robots', content: 'noindex' });
  });

  it('marca noindex quando a página não deve ser indexada', () => {
    const meta404 = montarMeta(
      { titulo: 'Não encontrada', descricao: 'x', caminho: '/404', indexar: false },
      config,
    );
    expect(meta404).toContainEqual({ name: 'robots', content: 'noindex' });
  });

  it('usa barra final só na raiz', () => {
    const inicio = montarMeta({ titulo: 'Início', descricao: 'x', caminho: '/' }, config);
    expect(inicio).toContainEqual({
      tagName: 'link',
      rel: 'canonical',
      href: 'https://sms.exemplo.dev/',
    });
  });
});
