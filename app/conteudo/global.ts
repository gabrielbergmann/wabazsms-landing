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
      'Números virtuais de WhatsApp do Brasil, com o código na tela e a reserva devolvida se ele não chegar.',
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
    preferenciasCookies: 'Preferências de cookies',
    direitos: `© ${marca.empresa}. ${marca.produto} é um produto da ${marca.empresa}.`,
    independencia: `O ${marca.produto} não é um produto da Meta nem do WhatsApp.`,
  },
} as const;
