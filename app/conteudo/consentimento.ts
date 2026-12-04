import { marca } from './marca';

// Texto do banner de cookies (ADR-004 da spec 001). Ao mudar o texto, suba a versão em
// app/analytics/preferencia-consentimento.ts para perguntar de novo. Revisão do Gabriel pendente.
export const conteudoConsentimento = {
  rotuloRegiao: 'Preferências de cookies',
  titulo: 'Cookies e privacidade',
  texto: `O ${marca.produto} usa cookies necessários para o site funcionar e, só se você permitir, cookies de medição do Google Analytics para entender as visitas e melhorar o site.`,
  linkPolitica: 'Política de Privacidade',
  aceitar: 'Aceitar',
  recusar: 'Recusar',
  preferencias: 'Preferências',
  salvar: 'Salvar escolha',
  voltar: 'Voltar',
  categorias: {
    necessarios: {
      titulo: 'Necessários',
      texto: 'Guardam a sua escolha sobre cookies. Sempre ativos.',
    },
    medicao: {
      titulo: 'Medição',
      texto:
        'Google Analytics 4: contagem de visitas e de cliques em "Criar conta" e "Entrar", sem dados pessoais.',
    },
  },
} as const;
