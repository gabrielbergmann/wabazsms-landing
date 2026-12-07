import { metaAprovada } from './estado-meta';
import { marca } from './marca';

export const conteudoGlobal = {
  chamadaCriarConta: 'Criar conta',
  entrar: 'Entrar',
  pularParaConteudo: 'Pular para o conteúdo',
  inicio: `${marca.produto}, página inicial`,
  navegacao: [
    { rotulo: 'Como funciona', caminho: '/como-funciona' },
    { rotulo: 'Níveis e preços', caminho: '/niveis' },
    { rotulo: 'Perguntas', caminho: '/perguntas-frequentes' },
  ],
  menu: { abrir: 'Abrir menu', fechar: 'Fechar menu', rotuloNavegacao: 'Navegação principal' },
  avisoPreco: 'O valor exato de cada nível aparece no app antes da compra.',
  rodape: {
    descricao:
      'Números virtuais brasileiros para WhatsApp, com ativação direta na WABA. Pague apenas quando o SMS chegar.',
    grupos: [
      {
        id: 'produto',
        titulo: 'Produto',
        links: [
          { rotulo: 'Como funciona', caminho: '/como-funciona' },
          { rotulo: 'Níveis e preços', caminho: '/niveis' },
          { rotulo: 'Perguntas frequentes', caminho: '/perguntas-frequentes' },
        ],
      },
      {
        id: 'legal',
        titulo: 'Legal',
        links: [
          { rotulo: 'Termos de Uso', caminho: '/termos' },
          { rotulo: 'Política de Privacidade', caminho: '/privacidade' },
        ],
      },
    ],
    tituloConta: 'Conta',
    whatsapp: 'Fale com a gente no WhatsApp',
    rotuloCnpj: 'CNPJ',
    confianca: [
      'Pix processado pelo Mercado Pago',
      // REVISAR ANTES DE PUBLICAR: P30 — confirmar o meio de pagamento e o estado do Embedded Signup da Meta (App Review, DP-12)
      metaAprovada
        ? 'BM conectada pelo cadastro oficial da Meta (Embedded Signup)'
        : 'BM conectada pelo cadastro oficial da Meta (Embedded Signup), em breve',
    ],
    preferenciasCookies: 'Preferências de cookies',
    direitos: `© ${marca.empresa}. ${marca.produto} é um produto da ${marca.empresa}.`,
    independencia: `O ${marca.produto} não é um produto da Meta nem do WhatsApp.`,
  },
} as const;
