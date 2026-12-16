import type { MetaDescriptor } from 'react-router';
import type { SeoPagina } from '~/conteudo/tipos';
import { configSite, montarUrlAbsoluta } from './config';
import { montarTrilha } from './dados-estruturados';

/** Conjunto completo de metadados de uma página (a rota substitui o meta inteiro do pai). */
export function montarMeta(seo: SeoPagina, config = configSite): MetaDescriptor[] {
  const url = montarUrlAbsoluta(seo.caminho, config.urlBase);
  const imagem = montarUrlAbsoluta(seo.imagem ?? config.imagemSocialPadrao, config.urlBase);
  const titulo = `${seo.titulo} | ${config.nome}`;
  const meta: MetaDescriptor[] = [
    { title: titulo },
    { name: 'description', content: seo.descricao },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'pt_BR' },
    { property: 'og:site_name', content: config.nome },
    { property: 'og:title', content: titulo },
    { property: 'og:description', content: seo.descricao },
    { property: 'og:url', content: url },
    { property: 'og:image', content: imagem },
    { property: 'og:image:width', content: String(config.imagemSocialLargura) },
    { property: 'og:image:height', content: String(config.imagemSocialAltura) },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: titulo },
    { name: 'twitter:description', content: seo.descricao },
    { name: 'twitter:image', content: imagem },
  ];
  if (seo.indexar === false) {
    meta.push({ name: 'robots', content: 'noindex' });
  }
  if (seo.trilha !== undefined) {
    meta.push({ 'script:ld+json': montarTrilha(seo.trilha, seo.caminho, config) });
  }
  return meta;
}
