import type { SeoPagina } from './tipos';

export const conteudoNaoEncontrada = {
  seo: {
    titulo: 'Página não encontrada',
    descricao: 'O endereço acessado não existe no site do WabazSMS.',
    caminho: '/404',
    indexar: false,
  } satisfies SeoPagina,
  codigo: 'Erro 404',
  titulo: 'Página não encontrada',
  texto: 'O endereço pode ter mudado ou estar digitado errado.',
  voltarInicio: 'Voltar para o início',
  verPerguntas: 'Ver perguntas frequentes',
  erroInesperado: {
    titulo: 'Algo deu errado',
    texto: 'Não foi possível exibir esta página. Tente de novo em instantes.',
  },
} as const;
