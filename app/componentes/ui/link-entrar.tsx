import { registrarEvento, type LocalEntrar } from '~/analytics/eventos';
import { linksApp } from '~/configuracao/links-app';
import { conteudoGlobal } from '~/conteudo/global';
import { montarClassesBotao, type TamanhoBotao, type VarianteBotao } from './classes-botao';

interface Propriedades {
  local: LocalEntrar;
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  className?: string;
  aoClicar?: () => void;
}

export function LinkEntrar({
  local,
  variante = 'fantasma',
  tamanho = 'md',
  className,
  aoClicar,
}: Propriedades) {
  return (
    <a
      href={linksApp.login}
      className={montarClassesBotao(variante, tamanho, className)}
      onClick={() => {
        registrarEvento('clique_entrar', { local });
        aoClicar?.();
      }}
    >
      {conteudoGlobal.entrar}
    </a>
  );
}
