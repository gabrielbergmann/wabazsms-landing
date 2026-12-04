import { describe, expect, it } from 'vitest';
import { todasPerguntas } from '~/conteudo/perguntas-frequentes';
import {
  dadosEstruturadosBase,
  montarOrganizacao,
  montarPaginaPerguntas,
  montarSiteWeb,
} from './dados-estruturados';

describe('dados estruturados', () => {
  it('descreve a Cronn e o site sem avaliação nem oferta', () => {
    const organizacao = montarOrganizacao();
    expect(organizacao).toMatchObject({ '@type': 'Organization', name: 'Cronn' });
    expect(montarSiteWeb()).toMatchObject({
      '@type': 'WebSite',
      name: 'WabazSMS',
      inLanguage: 'pt-BR',
    });
    const texto = JSON.stringify(dadosEstruturadosBase());
    expect(texto).not.toMatch(/aggregateRating|Review|Offer|price/i);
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
