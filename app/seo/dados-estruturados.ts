import type { MetaDescriptor } from 'react-router';
import type { Pergunta } from '~/conteudo/tipos';
import { configSite } from './config';

// JSON-LD só com fatos do PRD (skill seo): sem avaliação, oferta com preço ou número de clientes.

export function montarOrganizacao(config = configSite) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${config.urlBase}/#organizacao`,
    name: config.empresa,
    url: `${config.urlBase}/`,
    logo: `${config.urlBase}/favicon.svg`,
  };
}

export function montarSiteWeb(config = configSite) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${config.urlBase}/#site`,
    name: config.nome,
    url: `${config.urlBase}/`,
    inLanguage: 'pt-BR',
    publisher: { '@id': `${config.urlBase}/#organizacao` },
  };
}

export function montarPaginaPerguntas(perguntas: readonly Pergunta[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: perguntas.map((item) => ({
      '@type': 'Question',
      name: item.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: item.resposta },
    })),
  };
}

/** Descritores de JSON-LD comuns a todas as páginas (serializados pelo meta do React Router). */
export function dadosEstruturadosBase(config = configSite): MetaDescriptor[] {
  return [
    { 'script:ld+json': montarOrganizacao(config) },
    { 'script:ld+json': montarSiteWeb(config) },
  ];
}
