import { createHash } from 'node:crypto';

// CSP estrita para HTML estático (spec 001, ADR-005): scripts inline liberados só por hash.

const TIPOS_EXECUTAVEIS = new Set(['', 'module', 'text/javascript', 'application/javascript']);

/** Origens da Google tag e do GA4, liberadas só quando há ID de medição no build. */
export const ORIGENS_GA4 = {
  script: ['https://*.googletagmanager.com'],
  conexao: [
    'https://*.google-analytics.com',
    'https://*.analytics.google.com',
    'https://*.googletagmanager.com',
  ],
  imagem: ['https://*.google-analytics.com', 'https://*.googletagmanager.com'],
} as const;

function lerAtributo(atributos: string, nome: string): string | null {
  const encontrado = new RegExp(`\\b${nome}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(
    atributos,
  );
  if (!encontrado) return null;
  return encontrado[1] ?? encontrado[2] ?? encontrado[3] ?? '';
}

/** Conteúdo dos <script> inline executáveis (ignora src e blocos de dados como JSON-LD). */
export function extrairScriptsInline(html: string): string[] {
  const scripts: string[] = [];
  for (const encontrado of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
    const atributos = encontrado[1] ?? '';
    const conteudo = encontrado[2] ?? '';
    if (lerAtributo(atributos, 'src') !== null) continue;
    const tipo = (lerAtributo(atributos, 'type') ?? '').trim().toLowerCase();
    if (!TIPOS_EXECUTAVEIS.has(tipo)) continue;
    scripts.push(conteudo);
  }
  return scripts;
}

export function calcularHash(conteudo: string): string {
  return `'sha256-${createHash('sha256').update(conteudo, 'utf8').digest('base64')}'`;
}

export function montarCsp(hashes: Iterable<string>, comGa4: boolean): string {
  const unicos = [...new Set(hashes)].sort();
  const ga4 = (origens: readonly string[]) => (comGa4 ? origens : []);
  const diretivas: [string, ...string[]][] = [
    ['default-src', "'self'"],
    ['script-src', "'self'", ...unicos, ...ga4(ORIGENS_GA4.script)],
    ['style-src', "'self'"],
    ['img-src', "'self'", 'data:', ...ga4(ORIGENS_GA4.imagem)],
    ['font-src', "'self'"],
    ['connect-src', "'self'", ...ga4(ORIGENS_GA4.conexao)],
    ['frame-ancestors', "'none'"],
    ['base-uri', "'self'"],
    ['form-action', "'self'"],
    ['object-src', "'none'"],
  ];
  return diretivas.map((partes) => partes.join(' ')).join('; ');
}

/** Trecho de configuração do nginx incluído no cabeçalho de toda resposta. */
export function montarConfNginx(csp: string): string {
  if (csp.includes('"')) {
    throw new Error('A CSP não pode conter aspas duplas.');
  }
  return `# Gerado por scripts/pos-build.ts a cada build. Não edite.\nadd_header Content-Security-Policy "${csp}" always;\n`;
}
