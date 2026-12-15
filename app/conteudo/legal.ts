import { dadosEmpresa, marca } from './marca';

// Data da versão vigente dos Termos de Uso e da Política de Privacidade.
export const versaoLegal = 'Versão de 14/12/2026';

/** Razão social, CNPJ e endereço da Cronn, numa frase, para os textos legais. */
export const identificacaoEmpresa = `${dadosEmpresa.razaoSocial}, CNPJ ${dadosEmpresa.cnpj}, com sede na ${dadosEmpresa.endereco}`;

/** Canal único para dúvidas, pedidos do titular e exclusão de dados. */
export const contatoLegal = `Pelo e-mail ${dadosEmpresa.email}, com o assunto "Privacidade ${marca.produto}".`;
