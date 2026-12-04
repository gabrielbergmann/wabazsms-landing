import { configuracao } from '~/configuracao/configuracao';
import { marca } from '~/conteudo/marca';

export const configSite = {
  urlBase: configuracao.urlSite,
  nome: marca.produto,
  empresa: marca.empresa,
  imagemSocialPadrao: '/imagem-social.png',
  imagemSocialLargura: 1200,
  imagemSocialAltura: 630,
} as const;

export type ConfigSite = typeof configSite;

/** Monta URL absoluta a partir de um caminho do site (sem barra final, exceto na raiz). */
export function montarUrlAbsoluta(caminho: string, urlBase: string = configSite.urlBase): string {
  return new URL(caminho, `${urlBase}/`).toString();
}
