import { configuracao } from './configuracao';

// Destinos das chamadas para ação no app (DP-06; rotas /cadastro e /entrar do wabazsms-app).
export const linksApp = {
  cadastro: `${configuracao.urlApp}/cadastro`,
  login: `${configuracao.urlApp}/entrar`,
} as const;
