# AGENTS.md — Constituição da IA no `wabazsms-landing`

> Conduta do agente em **toda** tarefa neste repositório (site comercial do WabazSMS).
> As regras são afirmações EARS ubíquas: "O agente DEVE ..." vale sempre.

## 1. Linguagem

- O agente DEVE se comunicar em português do Brasil, com tom técnico e objetivo.
- O projeto DEVE ter código em português, sem acento; APIs de bibliotecas mantêm o
  nome original. Todo texto do site em português do Brasil.

## 2. Fontes de verdade

1. Spec da tarefa em `.spec/specs/`.
2. PRD técnico deste repositório: `.spec/prd.md`.
3. PRD do produto: `../wabazsms-docs/prd.md` (seção Site comercial).
4. Protótipo visual: `../wabazsms-docs/prototipo/` (identidade visual).
5. Guias de referência: `../wabazsms-docs/guias/`.
6. Skills em `.agents/skills/`.

## 3. Conferir antes de afirmar (regra mais importante)

- O agente DEVE ler o código e a documentação antes de afirmar ou alterar, e DEVE
  citar o arquivo ou a fonte.
- O agente NÃO DEVE inventar funcionalidade nem fabricar prova social: depoimento,
  nome ou logo de cliente, avaliação, estrela, selo, parceria ou estatística de uso são
  proibidos, mesmo marcados. Todo fato comercial DEVE vir do PRD ou do Gabriel.
- Promessa forte (número, prazo, preço provisório das DPs, garantia de tempo ou de
  resultado além da regra do PRD) é permitida (decisão do Gabriel, 03/12/2026, spec 002)
  SOMENTE se: (a) estiver num arquivo de `app/conteudo/`, precedida do comentário
  `// REVISAR ANTES DE PUBLICAR: Pnn — <motivo>`; e (b) constar com o mesmo `Pnn` em
  `CONTEUDO-A-REVISAR.md`, na raiz. O teste de conteúdo falha se as duas listas
  divergirem. Promessa falsa por natureza ("aprovação garantida na Meta", "sem risco de
  banimento", "número permanente") continua proibida.
- Na falta de um fato essencial que não caiba como promessa marcada, o agente DEVE usar
  `[NECESSITA CLARIFICAÇÃO]` e perguntar.
- O agente DEVE seguir o padrão do projeto e NÃO DEVE fazer gambiarra (`any`,
  `@ts-ignore`, `eslint-disable` sem motivo, componente duplicado, valor solto em vez
  de token de design).

## 4. Escopo de execução

- O agente DEVE executar apenas o que foi pedido.
- O agente NÃO DEVE, sem pedido explícito: deploy, `git push`, commit, ação no
  EasyPanel, alterar a propriedade do Google Analytics, usar chave de API de IA,
  instalar dependência sem justificativa, iniciar `pnpm dev`.

## 5. Gerenciador de pacotes

- O projeto DEVE usar exclusivamente **pnpm**.

## 6. Verificação antes de concluir

- O agente DEVE rodar `pnpm check` (format, lint, typecheck e testes unitários) antes
  de declarar qualquer tarefa concluída e relatar o resultado fielmente.
- QUANDO a tarefa mudar rotas, metadados ou o build, o agente DEVE rodar também
  `pnpm build` e conferir que cada rota saiu como HTML pré-renderizado.

## 7. SEO, desempenho e privacidade

- Toda página DEVE ser pré-renderizada, com título, descrição, URL canônica, Open
  Graph e dados estruturados. Ver skill `seo`.
- O Google Analytics DEVE carregar só depois do consentimento (Consent Mode v2). Ver
  skill `analytics-consentimento`.
- O site DEVE manter boas métricas de Core Web Vitals: imagens otimizadas, sem
  JavaScript desnecessário.

## 8. Testes

- O agente DEVE criar testes unitários (Vitest) para utilitários e componentes com
  lógica, ao lado do arquivo testado.

## 9. Commits

- Conventional Commits em português, direto na `main`. O agente DEVE sugerir a
  mensagem e só executar o commit quando pedido.

## 10. Em caso de ambiguidade

- O agente DEVE parar, perguntar e apresentar alternativas numeradas com a
  recomendação.
