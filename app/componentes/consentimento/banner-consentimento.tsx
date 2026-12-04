import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { conteudoConsentimento as texto } from '~/conteudo/consentimento';
import { montarClassesBotao } from '~/componentes/ui/classes-botao';

type Modo = 'resumo' | 'preferencias';

interface Propriedades {
  modoInicial: Modo;
  medicaoAtual: boolean;
  focarAoAbrir: boolean;
  aoEscolher: (medicao: boolean) => void;
  /** null quando ainda não há escolha: o visitante precisa decidir (não há "cancelar"). */
  aoCancelar: (() => void) | null;
}

const classeAcao = montarClassesBotao('secundario', 'md', 'flex-1 sm:flex-none');

/** Banner LGPD: aceitar, recusar e preferências com o mesmo destaque; não bloqueia o site. */
export function BannerConsentimento({
  modoInicial,
  medicaoAtual,
  focarAoAbrir,
  aoEscolher,
  aoCancelar,
}: Propriedades) {
  const [modo, setModo] = useState<Modo>(modoInicial);
  const [medicao, setMedicao] = useState(medicaoAtual);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const idTitulo = useId();
  const idMedicao = useId();

  useEffect(() => {
    if (focarAoAbrir) tituloRef.current?.focus();
  }, [focarAoAbrir]);

  return (
    <section
      aria-labelledby={idTitulo}
      className="fixed inset-x-3 bottom-3 z-50 rounded-cartao border border-borda bg-superficie p-5 shadow-pop sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md"
    >
      <h2
        id={idTitulo}
        ref={tituloRef}
        tabIndex={-1}
        className="text-[15px] font-semibold text-texto focus:outline-none"
      >
        {texto.titulo}
      </h2>

      {modo === 'resumo' ? (
        <>
          <p className="mt-2 text-sm leading-relaxed text-texto-2">
            {texto.texto}{' '}
            <Link to="/privacidade" className="font-medium text-texto underline underline-offset-2">
              {texto.linkPolitica}
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className={classeAcao}
              onClick={() => {
                aoEscolher(false);
              }}
            >
              {texto.recusar}
            </button>
            <button
              type="button"
              className={classeAcao}
              onClick={() => {
                setModo('preferencias');
              }}
            >
              {texto.preferencias}
            </button>
            <button
              type="button"
              className={classeAcao}
              onClick={() => {
                aoEscolher(true);
              }}
            >
              {texto.aceitar}
            </button>
          </div>
        </>
      ) : (
        <form
          className="mt-3"
          onSubmit={(evento) => {
            evento.preventDefault();
            aoEscolher(medicao);
          }}
        >
          <fieldset className="space-y-3">
            <legend className="sr-only">{texto.rotuloRegiao}</legend>
            <div className="flex items-start gap-3 rounded-padrao bg-superficie-2 p-3">
              <input
                type="checkbox"
                checked
                disabled
                aria-describedby={`${idMedicao}-necessarios`}
                className="mt-0.5 size-4 accent-destaque"
                id={`${idMedicao}-necessarios-caixa`}
              />
              <label htmlFor={`${idMedicao}-necessarios-caixa`} className="text-sm">
                <span className="font-medium text-texto">
                  {texto.categorias.necessarios.titulo}
                </span>
                <span id={`${idMedicao}-necessarios`} className="block text-texto-2">
                  {texto.categorias.necessarios.texto}
                </span>
              </label>
            </div>
            <div className="flex items-start gap-3 rounded-padrao bg-superficie-2 p-3">
              <input
                type="checkbox"
                id={idMedicao}
                checked={medicao}
                onChange={(evento) => {
                  setMedicao(evento.target.checked);
                }}
                className="mt-0.5 size-4 accent-destaque"
              />
              <label htmlFor={idMedicao} className="text-sm">
                <span className="font-medium text-texto">{texto.categorias.medicao.titulo}</span>
                <span className="block text-texto-2">{texto.categorias.medicao.texto}</span>
              </label>
            </div>
          </fieldset>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className={classeAcao}
              onClick={() => {
                if (aoCancelar) aoCancelar();
                else setModo('resumo');
              }}
            >
              {texto.voltar}
            </button>
            <button type="submit" className={classeAcao}>
              {texto.salvar}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
