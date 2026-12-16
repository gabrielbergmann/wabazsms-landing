import type { MetaDescriptor } from 'react-router';
import { dadosEmpresa } from '~/conteudo/marca';
import type { Pergunta } from '~/conteudo/tipos';
import { precoDddCentavos } from '~/conteudo/valores';
import { configSite, montarUrlAbsoluta } from './config';

// JSON-LD só com fatos (skill seo): sem avaliação nem número de clientes. As ofertas usam os
// preços de valores.ts, os mesmos da página (P35 em CONTEUDO-A-REVISAR.md).

/** "5531994605740" → "+55 31 99460-5740". */
function formatarTelefone(digitos: string): string {
  const formatado = digitos.replace(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/, '+$1 $2 $3-$4');
  return formatado.startsWith('+') ? formatado : `+${digitos}`;
}

export function montarOrganizacao(config = configSite, empresa = dadosEmpresa) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${config.urlBase}/#organizacao`,
    name: config.empresa,
    legalName: empresa.razaoSocial,
    url: `${config.urlBase}/`,
    logo: montarUrlAbsoluta(config.logo, config.urlBase),
    brand: { '@type': 'Brand', name: config.nome },
    ...(empresa.email ? { email: empresa.email } : {}),
    ...(empresa.whatsapp
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: formatarTelefone(empresa.whatsapp),
            contactType: 'customer service',
            availableLanguage: 'pt-BR',
          },
        }
      : {}),
  };
}

/** O serviço vendido, com as duas ofertas de número da página de preços. */
export function montarServicoNumero(config = configSite) {
  const reais = (centavos: number) => (centavos / 100).toFixed(2);
  const urlPrecos = montarUrlAbsoluta('/precos', config.urlBase);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Número virtual brasileiro para WhatsApp',
    serviceType: 'Número virtual para verificação do WhatsApp',
    provider: { '@id': `${config.urlBase}/#organizacao` },
    brand: { '@type': 'Brand', name: config.nome },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    url: urlPrecos,
    offers: [
      {
        '@type': 'Offer',
        name: 'Número com DDD aleatório',
        price: reais(precoDddCentavos.aleatorio),
        priceCurrency: 'BRL',
        url: urlPrecos,
      },
      {
        '@type': 'Offer',
        name: 'Número com DDD fixo',
        price: reais(precoDddCentavos.fixo),
        priceCurrency: 'BRL',
        url: urlPrecos,
      },
    ],
  };
}

/** Trilha Início → página, para as páginas internas. */
export function montarTrilha(nome: string, caminho: string, config = configSite) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: montarUrlAbsoluta('/', config.urlBase),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: nome,
        item: montarUrlAbsoluta(caminho, config.urlBase),
      },
    ],
  };
}

export function montarSiteWeb(config = configSite) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${config.urlBase}/#site`,
    name: config.nome,
    alternateName: 'Wabaz SMS',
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
