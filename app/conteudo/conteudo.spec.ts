import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { conteudoComoFunciona } from './como-funciona';
import { conteudoConsentimento } from './consentimento';
import { conteudoGlobal } from './global';
import { conteudoInicio } from './inicio';
import { marca } from './marca';
import { conteudoNaoEncontrada } from './nao-encontrada';
import {
  conteudoPerguntasFrequentes,
  gruposPerguntas,
  perguntasResumo,
  todasPerguntas,
} from './perguntas-frequentes';
import { conteudoPrivacidade } from './privacidade';
import * as produto from './produto';
import { conteudoPrecos, conteudoSecaoPrecos, dadosOpcoesDdd } from './precos';
import { promessas } from './promessas';
import { conteudoTermos } from './termos';
import { extrairIdsListados, extrairIdsMarcados } from '~/utilitarios/marcacao-revisao';

// Guarda da constituição (seção 3) e da skill conversao: promessa só marcada e listada;
// prova social inventada nunca.
const todoConteudo = JSON.stringify([
  conteudoComoFunciona,
  conteudoConsentimento,
  conteudoGlobal,
  conteudoInicio,
  marca,
  conteudoNaoEncontrada,
  conteudoPrecos,
  conteudoSecaoPrecos,
  dadosOpcoesDdd,
  conteudoPerguntasFrequentes,
  gruposPerguntas,
  conteudoPrivacidade,
  produto,
  promessas,
  conteudoTermos,
]);

const pastaConteudo = import.meta.dirname;
const arquivosConteudo = readdirSync(pastaConteudo).filter(
  (nome) => nome.endsWith('.ts') && !nome.endsWith('.spec.ts'),
);
const codigoConteudo = arquivosConteudo
  .map((nome) => readFileSync(join(pastaConteudo, nome), 'utf8'))
  .join('\n');
const listaRevisao = readFileSync(join(pastaConteudo, '..', '..', 'CONTEUDO-A-REVISAR.md'), 'utf8');

describe('conteúdo do site', () => {
  it('não tem marcador de clarificação pendente', () => {
    expect(todoConteudo).not.toContain('NECESSITA CLARIFICAÇÃO');
  });

  it('não cita fornecedores de números (ADR-008 do produto)', () => {
    expect(todoConteudo).not.toMatch(/sms24h|chipsms|onlinesim|sms-verification|\bSVN\b/i);
  });

  it('não expõe como o número é obtido nem promete entrega (ajuste1.md)', () => {
    // Termos e Privacidade ficam de fora: texto jurídico, revisado à parte.
    const conteudoComercial = JSON.stringify([
      conteudoComoFunciona,
      conteudoGlobal,
      conteudoInicio,
      conteudoPrecos,
      conteudoSecaoPrecos,
      dadosOpcoesDdd,
      gruposPerguntas,
      produto,
      promessas,
    ]);
    expect(conteudoComercial).not.toMatch(
      /fornecedores|troca (automática )?de fornecedor|tentativas?|que mais entrega|taxa de entrega|Bronze|Silver|Gold|sem banimento/i,
    );
  });

  it('não fabrica prova social nem promete o que é falso por natureza', () => {
    expect(todoConteudo).not.toMatch(
      /depoimento|avalia[çc][ãa]o|estrelas|★|\+\s?\d[\d.]*\s*(clientes|empresas|usu[áa]rios)|nossos clientes|clientes satisfeitos|\d+\s*%\s*de entrega|aprovação garantida|garantimos a aprovação|parceiro oficial|sem risco|número permanente|100\s*%/i,
    );
  });

  it('não usa clichês de texto genérico', () => {
    expect(todoConteudo).not.toMatch(
      /revolucion|potencializ|solução completa|em poucos cliques|tudo o que você precisa|eleve o seu/i,
    );
  });

  it('cada promessa marcada no código está na lista de revisão e vice-versa', () => {
    const marcados = extrairIdsMarcados(codigoConteudo);
    const listados = extrairIdsListados(listaRevisao);
    expect(marcados.size).toBeGreaterThan(0);
    expect([...marcados].sort()).toEqual([...listados].sort());
  });

  it('tem título e descrição de SEO únicos e dentro dos limites', () => {
    const seos = [
      conteudoInicio.seo,
      conteudoComoFunciona.seo,
      conteudoPrecos.seo,
      conteudoPerguntasFrequentes.seo,
      conteudoTermos.seo,
      conteudoPrivacidade.seo,
    ];
    expect(new Set(seos.map((seo) => seo.titulo)).size).toBe(seos.length);
    expect(new Set(seos.map((seo) => seo.descricao)).size).toBe(seos.length);
    for (const seo of seos) {
      expect(`${seo.titulo} | ${marca.produto}`.length, seo.titulo).toBeLessThanOrEqual(60);
      expect(seo.descricao.length, seo.descricao).toBeLessThanOrEqual(160);
    }
  });

  it('as perguntas da página inicial existem na página de perguntas frequentes', () => {
    expect(perguntasResumo.length).toBeGreaterThan(0);
    for (const pergunta of perguntasResumo) expect(todasPerguntas).toContain(pergunta);
  });
});
