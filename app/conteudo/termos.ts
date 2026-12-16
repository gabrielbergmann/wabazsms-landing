import { formatarDinheiro } from '~/utilitarios/dinheiro';
import { contatoLegal, identificacaoEmpresa, versaoLegal } from './legal';
import { marca } from './marca';
import type { DocumentoLegal } from './tipos';
import { planosLanding, recargaPix } from './valores';

const precosLanding = planosLanding
  .map((plano) => `${String(plano.horas)} horas (${formatarDinheiro(plano.precoCentavos)})`)
  .join(', ');

export const conteudoTermos: DocumentoLegal = {
  seo: {
    titulo: 'Termos de Uso',
    descricao: `Termos de Uso do ${marca.produto}: conta, carteira, pedidos de número, cobrança, ativação na WABA, landing de verificação e regras de uso.`,
    caminho: '/termos',
    trilha: 'Termos de Uso',
  },
  titulo: 'Termos de Uso',
  versao: versaoLegal,
  introducao: `Estes Termos de Uso regulam o uso do ${marca.produto}, serviço da ${identificacaoEmpresa}, que vende números virtuais de WhatsApp do Brasil para receber o código de verificação. Ao criar uma conta ou usar o serviço, você concorda com estes termos.`,
  secoes: [
    {
      titulo: '1. O serviço',
      paragrafos: [
        `O ${marca.produto} oferece a compra de números virtuais de WhatsApp do Brasil para receber o código de verificação, nos níveis Bronze, Silver e Gold, com exibição do código no app. Também oferece, de forma opcional, a ativação do número numa WABA de uma BM conectada, a gestão de BMs, WABAs e números, a landing de verificação temporária e uma API pública.`,
        'O serviço atende só o WhatsApp e só números do Brasil. O número é usado para receber o código de verificação e não é um aluguel de longo prazo: se a Meta pedir nova verificação depois, o número pode não estar mais disponível.',
        `O ${marca.produto} não é um produto da Meta nem do WhatsApp.`,
      ],
    },
    {
      titulo: '2. Conta e acesso',
      itens: [
        'O cadastro exige nome, e-mail, senha e CPF ou CNPJ válido, ou login com Google. Contas criadas pelo Google completam o CPF ou CNPJ antes de comprar, recarregar ou publicar.',
        'Pedidos, recargas e landings só são liberados depois da confirmação do e-mail.',
        'Você é responsável por manter a senha e o segundo fator em segurança. A verificação em duas etapas é obrigatória para Admins.',
        'Você pode encerrar as suas sessões ativas a qualquer momento.',
      ],
    },
    {
      titulo: '3. Organizações e perfis',
      paragrafos: [
        'Todo dado de negócio (carteira, pedidos, BMs, landings) pertence a uma organização. Ao confirmar o cadastro, você se torna Admin de uma organização e pode convidar pessoas com os perfis Admin, Operador ou Financeiro. O Admin responde pelos acessos que concede.',
      ],
    },
    {
      titulo: '4. Carteira e recargas',
      itens: [
        `A carteira é pré-paga, em reais, e recarregada por Pix, de ${formatarDinheiro(recargaPix.minimoCentavos)} a ${formatarDinheiro(recargaPix.maximoCentavos)} por recarga.`,
        'O crédito entra na carteira só depois da confirmação do pagamento, uma única vez por pagamento.',
        'O saldo não expira.',
        'O saldo não é devolvido em dinheiro. Ele só pode ser usado em pedidos de número e landings de verificação. Esta regra é informada antes da primeira recarga.',
        'Nesta fase não há pagamento por cartão ou boleto nem emissão de nota fiscal.',
      ],
    },
    {
      titulo: '5. Pedidos de número e cobrança',
      itens: [
        'O preço de cada nível é exibido no app antes da confirmação da compra.',
        'Ao criar o pedido, o valor fica reservado na carteira. A reserva vira cobrança quando o código chega.',
        'Se o código não chegar dentro da janela do pedido, o pedido é cancelado e a reserva é liberada integralmente.',
        'Um pedido sem código pode ser cancelado depois do tempo mínimo exigido pelo provedor, com liberação integral da reserva.',
        'Código entregue é venda concluída: depois que o código é entregue, nenhum estorno é devido, mesmo que a Meta recuse ou bana o número depois. Esta regra é informada antes da confirmação da compra.',
        'Cada organização pode ter até 30 pedidos em andamento ao mesmo tempo.',
        'O texto do SMS e o código são apagados 30 dias após o recebimento.',
      ],
    },
    {
      titulo: '6. Conexão com a Meta e ativação na WABA',
      itens: [
        'A conexão de BMs é opcional e feita pelo fluxo de cadastro da Meta. Os tokens de acesso são guardados criptografados e apagados quando você desconecta a BM.',
        'Na ativação na WABA, o sistema adiciona o número, pede o código à Meta e o confirma automaticamente. Se a Meta recusar alguma etapa depois de o código ter sido entregue, vale a regra de venda concluída.',
        'Os limites de mensagens da Meta são apenas exibidos; pedidos de aumento de limite não fazem parte do serviço.',
      ],
    },
    {
      titulo: '7. Landing de verificação',
      itens: [
        `A publicação é cobrada da carteira no ato, pelos prazos de ${precosLanding}.`,
        'No fim do prazo a landing sai do ar automaticamente. A renovação cobra o novo prazo e o soma ao vencimento.',
        'Você é responsável pela veracidade e pela licitude dos dados e imagens informados. Só os campos do formulário são publicados; HTML, scripts e estilos enviados não são exibidos.',
        'A landing não garante a aprovação da empresa pela Meta.',
      ],
    },
    {
      titulo: '8. API pública',
      paragrafos: [
        'O Admin pode criar e revogar chaves de API com escopos e cadastrar webhooks. A chave é exibida uma única vez; guardá-la com segurança é responsabilidade do cliente. Chamadas que movimentam dinheiro exigem chave de idempotência.',
      ],
    },
    {
      titulo: '9. Uso proibido',
      itens: [
        'Usar o serviço para fraude, para enganar pessoas ou empresas ou para qualquer finalidade ilegal.',
        'Tentar usar os números em serviços diferentes do WhatsApp.',
        'Burlar limites, mecanismos de segurança ou a verificação de robôs do serviço.',
      ],
      paragrafos: [
        `A ${marca.empresa} pode bloquear usuários e organizações que descumprirem estes termos.`,
      ],
    },
    {
      titulo: '10. Privacidade',
      paragrafos: [
        'O tratamento de dados pessoais segue a Política de Privacidade, que faz parte destes termos.',
      ],
    },
    {
      titulo: '11. Alterações',
      paragrafos: [
        'Estes termos podem ser atualizados. A data da versão vigente aparece no topo desta página.',
      ],
    },
    {
      titulo: '12. Contato',
      paragrafos: [`Dúvidas sobre estes termos ou sobre o serviço: ${contatoLegal}`],
    },
  ],
};
