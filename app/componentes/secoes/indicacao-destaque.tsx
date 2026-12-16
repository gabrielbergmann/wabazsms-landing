import { ArrowRight, CheckCheck, Gift, Link2, type LucideIcon, Wallet } from 'lucide-react';
import { useId, useState } from 'react';
import { Link } from 'react-router';
import { ChamadaCriarConta } from '~/componentes/ui/chamada-criar-conta';
import { Secao } from '~/componentes/ui/secao';
import { conteudoIndicacaoInicio, creditoSimulado } from '~/conteudo/precos';
import { formatarDinheiro } from '~/utilitarios/dinheiro';

type Conteudo = typeof conteudoIndicacaoInicio;

const icones: Record<Conteudo['passos'][number]['icone'], LucideIcon> = {
  link: Link2,
  presente: Gift,
  carteira: Wallet,
};

const classeControle = 'mt-3 h-2 w-full cursor-pointer accent-acento';

/** Simulador do crédito de indicação: dois controles e o resultado em reais e em números. */
function Simulador({ simulador }: { simulador: Conteudo['simulador'] }) {
  const id = useId();
  const [pessoas, setPessoas] = useState<number>(simulador.pessoas.inicial);
  const [deposito, setDeposito] = useState<number>(simulador.depositoCentavos.inicial);
  const credito = creditoSimulado(pessoas, deposito);
  const numeros = Math.floor(credito / simulador.precoNumeroCentavos);

  return (
    <div className="claro rounded-bloco bg-superficie p-6 text-texto shadow-elevada sm:p-8">
      <h3 className="text-lg font-semibold">{simulador.titulo}</h3>
      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={`${id}-pessoas`} className="text-sm text-texto-2">
            {simulador.rotuloPessoas}
          </label>
          <output htmlFor={`${id}-pessoas`} className="dado text-lg font-bold">
            {pessoas}
          </output>
        </div>
        <input
          id={`${id}-pessoas`}
          type="range"
          min={simulador.pessoas.minimo}
          max={simulador.pessoas.maximo}
          step={simulador.pessoas.passo}
          value={pessoas}
          onChange={(evento) => {
            setPessoas(Number(evento.target.value));
          }}
          className={classeControle}
        />
      </div>
      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={`${id}-deposito`} className="text-sm text-texto-2">
            {simulador.rotuloDeposito}
          </label>
          <output htmlFor={`${id}-deposito`} className="dado text-lg font-bold">
            {formatarDinheiro(deposito)}
          </output>
        </div>
        <input
          id={`${id}-deposito`}
          type="range"
          min={simulador.depositoCentavos.minimo}
          max={simulador.depositoCentavos.maximo}
          step={simulador.depositoCentavos.passo}
          value={deposito}
          onChange={(evento) => {
            setDeposito(Number(evento.target.value));
          }}
          className={classeControle}
        />
      </div>
      <div className="mt-7 rounded-padrao bg-destaque-suave p-5" aria-live="polite">
        <p
          key={credito}
          className="pulso dado text-4xl font-bold tracking-tight text-texto sm:text-5xl"
        >
          {formatarDinheiro(credito)}
        </p>
        <p className="mt-1 text-sm text-texto-2">
          {`em crédito, o bastante para ${String(numeros)} ${numeros === 1 ? 'número' : 'números'} com DDD aleatório`}
        </p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-texto-2">{simulador.aviso}</p>
    </div>
  );
}

/** Conversa de WhatsApp desenhada (decorativa no visual, legível como texto). */
function Conversa({ conversa }: { conversa: Conteudo['conversa'] }) {
  return (
    <figure data-revelar="">
      <div className="claro mx-auto max-w-sm overflow-hidden rounded-[2rem] border-[6px] border-texto/80 bg-fundo shadow-elevada">
        <div className="flex items-center gap-3 bg-destaque-forte px-4 py-3 text-branco">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-branco/20 text-xs font-bold">
            GO
          </span>
          <p className="text-sm font-semibold">{conversa.contato}</p>
        </div>
        <div className="space-y-2 bg-superficie-3 px-3 py-5">
          <p className="text-center text-[11px] font-medium text-texto-2">{conversa.rotulo}</p>
          <div className="bolha-mensagem ml-auto max-w-[90%] rounded-padrao rounded-tr-none bg-destaque-suave p-3 text-[13px] leading-relaxed text-texto shadow-cartao">
            <p>{conversa.texto}</p>
            <p className="mt-1.5 font-mono text-xs font-semibold break-all text-destaque-forte underline">
              {conversa.link}
            </p>
            <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-texto-2">
              {conversa.hora}
              <CheckCheck aria-hidden="true" className="size-3.5 text-destaque" />
            </p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-texto-2">{conversa.legenda}</figcaption>
    </figure>
  );
}

/** Indicação na Início: bloco escuro com os três passos, o simulador e a conversa pronta. */
export function IndicacaoDestaque() {
  const { titulo, subtitulo, passos, simulador, conversa, linkRegras } = conteudoIndicacaoInicio;
  return (
    <Secao rotuloId="titulo-indicacao" id="indicacao" espaco="compacto">
      <div
        data-revelar=""
        className="escuro recorte-chip relative overflow-hidden rounded-bloco bg-noite px-6 py-12 sm:px-12 sm:py-16"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-acento px-3 py-1 text-xs font-bold text-branco">
              <Gift aria-hidden="true" className="size-3.5" />
              {conteudoIndicacaoInicio.sobretitulo}
            </p>
            <h2
              id="titulo-indicacao"
              className="display mt-5 max-w-2xl text-[2.1rem] text-balance sm:text-5xl"
            >
              {titulo}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-texto-2 sm:text-lg">
              {subtitulo}
            </p>
            <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {passos.map((passo) => {
                const Icone = icones[passo.icone];
                return (
                  <li
                    key={passo.titulo}
                    className="rounded-padrao border border-texto/20 p-4 transition-colors duration-300 hover:border-acento"
                  >
                    <Icone aria-hidden="true" className="size-5 text-destaque" />
                    <p className="mt-3 font-semibold">{passo.titulo}</p>
                    <p className="mt-1 text-sm text-texto-2">{passo.texto}</p>
                  </li>
                );
              })}
            </ol>
          </div>
          <Simulador simulador={simulador} />
        </div>
        <div className="mt-12 grid grid-cols-1 items-center gap-10 border-t border-texto/20 pt-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h3 className="text-2xl font-extrabold tracking-[-0.02em] [font-stretch:112%] sm:text-3xl">
              {conversa.chamada}
            </h3>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-texto-2">
              {conversa.apoio}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ChamadaCriarConta local="indicacao" tamanho="lg" comSeta />
              <Link
                to={linkRegras.caminho}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-destaque"
              >
                {linkRegras.rotulo}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
          <Conversa conversa={conversa} />
        </div>
      </div>
    </Secao>
  );
}
