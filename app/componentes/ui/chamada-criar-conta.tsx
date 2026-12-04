import { ArrowRight } from 'lucide-react';
import { registrarEvento, type LocalCriarConta } from '~/analytics/eventos';
import { linksApp } from '~/configuracao/links-app';
import { conteudoGlobal } from '~/conteudo/global';
import {
  classeSetaBotao,
  montarClassesBotao,
  type TamanhoBotao,
  type VarianteBotao,
} from './classes-botao';

interface Propriedades {
  local: LocalCriarConta;
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  comSeta?: boolean;
  className?: string;
  aoClicar?: () => void;
}

/** Chamada única para criar conta no app: mesmo rótulo e destino em todo o site (skill conversao). */
export function ChamadaCriarConta({
  local,
  variante = 'destaque',
  tamanho = 'md',
  comSeta = false,
  className,
  aoClicar,
}: Propriedades) {
  return (
    <a
      href={linksApp.cadastro}
      className={montarClassesBotao(variante, tamanho, className)}
      onClick={() => {
        registrarEvento('clique_criar_conta', { local });
        aoClicar?.();
      }}
    >
      {conteudoGlobal.chamadaCriarConta}
      {comSeta ? <ArrowRight aria-hidden="true" className={classeSetaBotao} /> : null}
    </a>
  );
}
