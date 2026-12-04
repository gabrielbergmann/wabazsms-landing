---
name: analytics-consentimento
description: >-
  Medição do wabazsms-landing com Google Analytics 4 somente após consentimento
  (Consent Mode v2): banner de cookies LGPD com aceitar e recusar no mesmo destaque,
  preferência revogável, carga do gtag só depois do aceite, padrões de consentimento
  negados, eventos de conversão (clique em criar conta) e o que nunca enviar ao GA.
  Use ao mexer em GA4, gtag, Google Tag Manager, banner ou preferências de cookies,
  consentimento, evento, conversão ou medição. Palavras-gatilho: analytics, GA4,
  gtag, GTM, cookie, consentimento, LGPD, Consent Mode, evento, conversão, UTM.
---

# Analytics e consentimento no wabazsms-landing

## Visão geral

O site mede visitas e conversões no GA4 **somente após o consentimento** do
visitante, com Consent Mode v2 (RF-SITE-02; constituição seção 7). Antes do aceite,
nenhum script do Google é baixado e nenhum cookie de medição é criado. Detalhes da API
do gtag, das origens e da versão no guia
`../wabazsms-docs/guias/tecnologias/ga4-consent-mode.md`.

## Regras (faça)

- **Um módulo só cuida do GA.** `app/analytics/` contém a preferência, a carga do
  gtag e `registrarEvento`. Componentes nunca chamam `gtag` direto.

  ```
  app/analytics/
    preferencia-consentimento.ts   # ler, gravar e revogar a escolha
    carregar-ga4.ts                # injeta o gtag só depois do aceite
    eventos.ts                     # registrarEvento tipado
  app/componentes/consentimento/
    banner-consentimento.tsx
  ```

- **Sem escolha, sem GA.** No carregamento, se não há preferência gravada, mostre o
  banner e não carregue nada. Se a preferência é "aceito", carregue. Se é "recusado",
  não carregue.

  ```ts
  // app/analytics/carregar-ga4.ts
  export function carregarGa4(idMedicao: string) {
    if (document.getElementById('ga4')) return;
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' }); // só medição
    window.gtag('js', new Date());
    window.gtag('config', idMedicao);

    const script = document.createElement('script');
    script.id = 'ga4';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(idMedicao)}`;
    document.head.appendChild(script);
  }
  ```

  Os sinais de anúncio (`ad_storage`, `ad_user_data`, `ad_personalization`) ficam
  negados: o PRD não prevê anúncios nem remarketing. Liberá-los exige pedido e novo
  texto de consentimento. Confirme a forma exata (inclusive `arguments` no `gtag`) no
  guia.

- **Banner LGPD claro e equilibrado.** Texto curto dizendo o que é medido e para
  quê, link para a Política de Privacidade, botões **Aceitar** e **Recusar** com o
  mesmo destaque visual, sem caixa pré-marcada. O banner não bloqueia a leitura do
  site. Acessível: região com rótulo, foco por teclado, sem armadilha de foco.

  ```tsx
  <section aria-label="Preferências de cookies" className="...">
    <p>{conteudoConsentimento.texto} <a href="/privacidade">{conteudoConsentimento.linkPolitica}</a></p>
    <Botao variante="secundario" onClick={recusar}>{conteudoConsentimento.recusar}</Botao>
    <Botao variante="secundario" onClick={aceitar}>{conteudoConsentimento.aceitar}</Botao>
  </section>
  ```

  O texto do banner fica em `app/conteudo/consentimento.ts` e precisa de revisão do
  Gabriel; a página de privacidade depende da lista de páginas, em aberto.

- **Escolha revogável a qualquer momento.** Link "Preferências de cookies" no
  rodapé reabre o banner. Ao recusar depois de ter aceitado: grave a recusa, chame
  `gtag('consent', 'update', { analytics_storage: 'denied' })`, apague os cookies `_ga`
  do domínio e não carregue mais o GA nas próximas visitas.

- **Guardar só a escolha.** A preferência (aceito ou recusado, data e versão do texto)
  fica em `localStorage`. Ao mudar o texto do banner, suba a versão para pedir de novo.
  O prazo de validade da escolha não está no PRD:
  `[NECESSITA CLARIFICAÇÃO: por quanto tempo a escolha de consentimento vale antes de perguntar de novo?]`.

- **Eventos de conversão tipados.** A conversão do site é o visitante ir criar conta
  no app (RF-SITE-03). Registre o clique em cada chamada para ação com o local de
  origem.

  ```ts
  // app/analytics/eventos.ts
  type EventosSite = {
    clique_criar_conta: { local: 'cabecalho' | 'hero' | 'niveis' | 'chamada_final' | 'rodape' };
    clique_entrar: { local: 'cabecalho' };
  };

  export function registrarEvento<N extends keyof EventosSite>(nome: N, parametros: EventosSite[N]) {
    if (typeof window.gtag !== 'function') return; // sem consentimento, nada sai
    window.gtag('event', nome, parametros);
  }
  ```

  Nomes de evento são proposta: confirme com o Gabriel. Marcar um evento como
  conversão (evento-chave) é feito na propriedade do GA4, e o agente **não** altera a
  propriedade (constituição, seção 4).

- **ID de medição por `VITE_*`.** Ele é público.
  `[NECESSITA CLARIFICAÇÃO: ID da propriedade GA4 e se haverá Google Tag Manager]`.
  Enquanto estiver em aberto, o build de produção não carrega GA e não deve inventar
  ID. Se for decidido usar GTM, a regra de "só após consentimento" vale para o
  contêiner inteiro.

- **Medição de ponta a ponta com o app** (UTM repassado ao cadastro, medição do
  cadastro concluído) não está no PRD. Não implemente sem pedido.

- **Teste o fluxo** com Vitest: sem escolha não há `script#ga4`; aceitar injeta uma
  vez; recusar não injeta; revogar atualiza o consentimento; `registrarEvento` não
  faz nada sem `gtag`.

## Anti-padrões (não faça)

- Colar o snippet do gtag no `<head>` do `root.tsx`. Ele roda antes da escolha.

  ```html
  <!-- errado -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>
  ```

- Botão "Aceitar" grande e colorido e "Recusar" escondido como link cinza, ou banner
  que some ao rolar e conta como aceite.
- Enviar dado pessoal ao GA (e-mail, telefone, CPF, nome) em evento, parâmetro ou URL.
- Modo avançado do Consent Mode (carregar o gtag antes do aceite com sinais negados):
  contraria a regra de só carregar após o consentimento.
- Liberar sinais de anúncio "por padrão".
- Chamar `window.gtag` direto de componente.
- Alterar a propriedade do GA4, criar conversões ou públicos sem pedido.

## Referências

- Constituição: `.agents/rules/AGENTS.md` (seções 4 e 7)
- PRD técnico: `.spec/prd.md` (Questões em aberto)
- PRD do produto: `../wabazsms-docs/prd.md` (RF-SITE-02, RF-SITE-03, Restrições: LGPD)
- Guia: `../wabazsms-docs/guias/tecnologias/ga4-consent-mode.md`
- Skills relacionadas: `seguranca`, `conversao`, `seo`
