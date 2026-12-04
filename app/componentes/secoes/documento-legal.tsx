import { TriangleAlert } from 'lucide-react';
import type { DocumentoLegal as Documento } from '~/conteudo/tipos';

const ancora = (titulo: string) =>
  titulo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Termos e Política de Privacidade: rascunho marcado para revisão jurídica (DP-07). */
export function DocumentoLegal({ documento }: { documento: Documento }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{documento.titulo}</h1>
      <p className="mt-3 text-sm text-texto-2">{documento.versao}</p>
      <p
        role="note"
        className="mt-6 flex gap-3 rounded-padrao border-2 border-texto/15 p-4 text-sm text-texto"
      >
        <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destaque" />
        <span>{documento.aviso}</span>
      </p>
      <p className="mt-8 text-base leading-relaxed text-texto-2">{documento.introducao}</p>
      {documento.secoes.map((secao) => (
        <section key={secao.titulo} aria-labelledby={ancora(secao.titulo)} className="mt-10">
          <h2 id={ancora(secao.titulo)} className="text-xl font-semibold tracking-tight">
            {secao.titulo}
          </h2>
          {secao.itens ? (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-texto-2 marker:text-texto-3">
              {secao.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {secao.paragrafos?.map((paragrafo) => (
            <p key={paragrafo} className="mt-3 text-base leading-relaxed text-texto-2">
              {paragrafo}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
