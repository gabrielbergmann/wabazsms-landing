import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { carregarGa4, revogarGa4 } from '~/analytics/carregar-ga4';
import {
  assinarConsentimento,
  obterPreferenciaNoNavegador,
  obterPreferenciaNoServidor,
  registrarEscolha,
} from '~/analytics/loja-consentimento';
import { configuracao } from '~/configuracao/configuracao';
import { BannerConsentimento } from './banner-consentimento';
import { ContextoConsentimento } from './contexto-consentimento';

interface Propriedades {
  /** ID de medição do GA4; sem ele, nada é carregado e não há banner (spec 001, ADR-003). */
  idGa4?: string | null;
  children: ReactNode;
}

export function ProvedorConsentimento({ idGa4 = configuracao.idGa4, children }: Propriedades) {
  const preferencia = useSyncExternalStore(
    assinarConsentimento,
    obterPreferenciaNoNavegador,
    obterPreferenciaNoServidor,
  );
  const [preferenciasAbertas, setPreferenciasAbertas] = useState(false);
  const [abertoPeloRodape, setAbertoPeloRodape] = useState(false);
  const disponivel = idGa4 !== null;

  useEffect(() => {
    if (idGa4 !== null && preferencia?.medicao === true) {
      carregarGa4(idGa4);
    }
  }, [idGa4, preferencia]);

  const abrirPreferencias = useCallback(() => {
    setPreferenciasAbertas(true);
    setAbertoPeloRodape(true);
  }, []);

  const escolher = useCallback(
    (medicao: boolean) => {
      const tinhaAceitado = preferencia?.medicao === true;
      registrarEscolha(medicao);
      if (!medicao && tinhaAceitado) revogarGa4();
      setPreferenciasAbertas(false);
      setAbertoPeloRodape(false);
    },
    [preferencia],
  );

  const cancelarPreferencias = useCallback(() => {
    setPreferenciasAbertas(false);
    setAbertoPeloRodape(false);
  }, []);

  const valor = useMemo(() => ({ disponivel, abrirPreferencias }), [disponivel, abrirPreferencias]);

  // undefined: ainda na hidratação (HTML pré-renderizado), nada de banner.
  const semEscolha = preferencia === null;
  const exibir = disponivel && preferencia !== undefined && (semEscolha || preferenciasAbertas);

  return (
    <ContextoConsentimento value={valor}>
      {children}
      {exibir ? (
        <BannerConsentimento
          modoInicial={preferenciasAbertas ? 'preferencias' : 'resumo'}
          medicaoAtual={preferencia?.medicao ?? false}
          focarAoAbrir={abertoPeloRodape}
          aoEscolher={escolher}
          aoCancelar={semEscolha ? null : cancelarPreferencias}
        />
      ) : null}
    </ContextoConsentimento>
  );
}
