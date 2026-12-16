import { describe, expect, it } from 'vitest';
import { todasPerguntas } from '~/conteudo/perguntas-frequentes';
import { configSite } from './config';
import {
  dadosEstruturadosBase,
  montarOrganizacao,
  montarPaginaPerguntas,
  montarServicoNumero,
  montarSiteWeb,
  montarTrilha,
} from './dados-estruturados';

describe('dados estruturados', () => {
  it('descreve a Cronn e o site sem avaliação nem oferta', () => {
    const organizacao = montarOrganizacao();
    expect(organizacao).toMatchObject({
      '@type': 'Organization',
      name: 'Cronn',
      legalName: 'Cronn Tecnologia Ltda',
      brand: { name: 'WabazSMS' },
      contactPoint: { telephone: '+55 31 99460-5740' },
    });
    // Logo em PNG: o Google não usa SVG como logo da organização.
    expect(organizacao.logo).toMatch(/\/icone-512\.png$/);
    expect(montarSiteWeb()).toMatchObject({
      '@type': 'WebSite',
      name: 'WabazSMS',
      inLanguage: 'pt-BR',
    });
    const texto = JSON.stringify(dadosEstruturadosBase());
    expect(texto).not.toMatch(/aggregateRating|Review|Offer|price/i);
  });

  it('marca o serviço com as duas ofertas, nos mesmos preços da página', () => {
    const servico = montarServicoNumero();
    expect(servico['@type']).toBe('Service');
    expect(servico.offers.map((oferta) => [oferta.price, oferta.priceCurrency])).toEqual([
      ['20.00', 'BRL'],
      ['22.00', 'BRL'],
    ]);
  });

  it('monta a trilha Início → página', () => {
    const trilha = montarTrilha('Preços', '/precos', {
      ...configSite,
      urlBase: 'https://sms.exemplo.dev',
    });
    expect(trilha.itemListElement.map((item) => item.item)).toEqual([
      'https://sms.exemplo.dev/',
      'https://sms.exemplo.dev/precos',
    ]);
  });

  it('monta FAQPage com todas as perguntas visíveis', () => {
    const faq = montarPaginaPerguntas(todasPerguntas);
    expect(faq['@type']).toBe('FAQPage');
    expect(faq.mainEntity).toHaveLength(todasPerguntas.length);
    expect(faq.mainEntity[0]).toEqual({
      '@type': 'Question',
      name: todasPerguntas[0]?.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: todasPerguntas[0]?.resposta },
    });
  });
});
