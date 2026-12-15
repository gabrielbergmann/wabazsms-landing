import { describe, expect, it } from 'vitest';
import { lerConfiguracao } from './ler-configuracao';

describe('lerConfiguracao', () => {
  it('usa os padrões da DP-06 quando nada é informado', () => {
    expect(lerConfiguracao({})).toEqual({
      urlSite: 'https://sms.cronn.dev',
      urlApp: 'https://app.sms.cronn.dev',
      idGa4: null,
      idGtm: 'GTM-53N8RRR9',
    });
  });

  it('troca o contêiner do GTM por variável e desliga com valor fora do formato', () => {
    expect(lerConfiguracao({ VITE_GTM_ID: ' GTM-ABC1234 ' }).idGtm).toBe('GTM-ABC1234');
    expect(lerConfiguracao({ VITE_GTM_ID: 'desligado' }).idGtm).toBeNull();
    expect(lerConfiguracao({ VITE_GTM_ID: 'GTM-<script>' }).idGtm).toBeNull();
  });

  it('aceita URLs informadas e remove a barra final', () => {
    const configuracao = lerConfiguracao({
      VITE_SITE_URL: 'http://localhost:4181/',
      VITE_APP_URL: ' https://app.exemplo.dev/ ',
      VITE_GA4_ID: 'G-ABC1234XYZ',
    });
    expect(configuracao).toEqual({
      urlSite: 'http://localhost:4181',
      urlApp: 'https://app.exemplo.dev',
      idGa4: 'G-ABC1234XYZ',
      idGtm: 'GTM-53N8RRR9',
    });
  });

  it('trata valor vazio como ausente', () => {
    expect(lerConfiguracao({ VITE_SITE_URL: '  ', VITE_GA4_ID: '' }).urlSite).toBe(
      'https://sms.cronn.dev',
    );
  });

  it('ignora ID do GA4 fora do formato G-XXXX', () => {
    expect(lerConfiguracao({ VITE_GA4_ID: 'UA-12345-1' }).idGa4).toBeNull();
    expect(lerConfiguracao({ VITE_GA4_ID: 'G-<script>' }).idGa4).toBeNull();
  });

  it('falha com mensagem clara para URL inválida', () => {
    expect(() => lerConfiguracao({ VITE_SITE_URL: 'sms.cronn.dev' })).toThrow(
      /VITE_SITE_URL inválida/,
    );
    expect(() => lerConfiguracao({ VITE_APP_URL: 'ftp://app.cronn.dev' })).toThrow(/http ou https/);
  });
});
