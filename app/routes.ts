import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';
import { caminhoNaoEncontrada, paginasPublicadas, rotasDeRecurso } from './seo/rotas';

const semBarraInicial = (caminho: string) => caminho.replace(/^\//, '');

export default [
  layout('componentes/layout/layout-site.tsx', [
    ...paginasPublicadas.map((pagina) =>
      pagina.caminho === '/'
        ? index(pagina.arquivo)
        : route(semBarraInicial(pagina.caminho), pagina.arquivo),
    ),
    route(semBarraInicial(caminhoNaoEncontrada), 'routes/nao-encontrada.tsx'),
    route('*', 'routes/qualquer-outra.tsx'),
  ]),
  ...rotasDeRecurso.map((rota) => route(semBarraInicial(rota.caminho), rota.arquivo)),
] satisfies RouteConfig;
