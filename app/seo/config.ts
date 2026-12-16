import { configuracao } from '~/configuracao/configuracao';
import { marca } from '~/conteudo/marca';

export const configSite = {
  urlBase: configuracao.urlSite,
  nome: marca.produto,
  empresa: marca.empresa,
  imagemSocialPadrao: '/og-inicio.png',
  /** Logo da organização no JSON-LD: PNG quadrado (o Google não usa o SVG como logo). */
  logo: '/icone-512.png',
  imagemSocialLargura: 1200,
  imagemSocialAltura: 630,
} as const;

export type ConfigSite = typeof configSite;

/** Monta URL absoluta a partir de um caminho do site (sem barra final, exceto na raiz). */
export function montarUrlAbsoluta(caminho: string, urlBase: string = configSite.urlBase): string {
  return new URL(caminho, `${urlBase}/`).toString();
}
