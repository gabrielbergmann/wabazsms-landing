// Nome provisório do produto (PRD: "WabazSMS (nome provisório)"): aparece só aqui.
export const marca = {
  produto: 'WabazSMS',
  empresa: 'Cronn',
  descricaoCurta:
    'Plataforma para operar WhatsApp: números brasileiros com ativação direta na WABA, carteira em reais e reserva devolvida se o SMS não chegar.',
} as const;

/**
 * Dados da Cronn mostrados no rodapé e na chamada final. Preencher com os dados reais antes de
 * publicar (CONTEUDO-A-REVISAR.md, "Dados pendentes"); campo vazio não aparece no site.
 */
export const dadosEmpresa: {
  razaoSocial: string;
  cnpj: string;
  endereco: string;
  email: string;
  whatsapp: string;
} = {
  // Cartão CNPJ da Receita Federal, emitido em 01/06/2026 (situação ativa).
  razaoSocial: 'Cronn Tecnologia Ltda',
  cnpj: '67.080.512/0001-86',
  endereco:
    'Rua Rio Grande do Norte, 1435, Sala 708, Pavimento 7, Savassi, Belo Horizonte/MG, CEP 30130-138',
  // Contato da Cronn informado também no app da Meta (encarregado de dados).
  email: 'contato.cronn@gmail.com',
  // Só dígitos, com DDI e DDD (por exemplo, 55 + DDD + número).
  whatsapp: '5531994605740',
};

/** Link de conversa no WhatsApp, ou nada quando o número ainda não foi informado. */
export function linkWhatsapp(): string | null {
  return dadosEmpresa.whatsapp ? `https://wa.me/${dadosEmpresa.whatsapp}` : null;
}
