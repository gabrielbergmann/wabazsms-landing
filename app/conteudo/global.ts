import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { metaAprovada } from './estado-meta';
import { marca } from './marca';
import { precoDddCentavos } from './valores';

export const conteudoGlobal = {
  chamadaCriarConta: 'Criar conta',
  entrar: 'Entrar',
  pularParaConteudo: 'Pular para o conteúdo',
  inicio: `${marca.produto}, página inicial`,
  navegacao: [
    { rotulo: 'Como funciona', caminho: '/como-funciona' },
    { rotulo: 'Preços', caminho: '/precos' },
    { rotulo: 'Perguntas', caminho: '/perguntas-frequentes' },
    // REVISAR ANTES DE PUBLICAR: P38 — indicação: 10% de cada depósito do indicado por 90 dias
    { rotulo: 'Indique e ganhe', caminho: '/#indicacao', selo: '10%' },
  ] satisfies readonly { rotulo: string; caminho: string; selo?: string }[],
  menu: { abrir: 'Abrir menu', fechar: 'Fechar menu', rotuloNavegacao: 'Navegação principal' },
  // REVISAR ANTES DE PUBLICAR: P35 — preço por número por DDD (decisão do Miguel, 16/12/2026)
  avisoPreco: `${formatarDinheiro(precoDddCentavos.aleatorio)} por número com DDD aleatório e ${formatarDinheiro(precoDddCentavos.fixo)} com DDD fixo.`,
  rodape: {
    descricao:
      'Números virtuais brasileiros para WhatsApp, com ativação direta na WABA. Você só é cobrado quando o código chega.',
    grupos: [
      {
        id: 'produto',
        titulo: 'Produto',
        links: [
          { rotulo: 'Como funciona', caminho: '/como-funciona' },
          { rotulo: 'Preços', caminho: '/precos' },
          { rotulo: 'Indique e ganhe', caminho: '/precos#indicacao' },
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
