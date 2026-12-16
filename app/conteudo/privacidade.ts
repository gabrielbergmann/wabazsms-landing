import { contatoLegal, identificacaoEmpresa, versaoLegal } from './legal';
import { dadosEmpresa, marca } from './marca';
import type { DocumentoLegal } from './tipos';

export const conteudoPrivacidade: DocumentoLegal = {
  seo: {
    titulo: 'Política de Privacidade',
    descricao: `Como o ${marca.produto} trata dados pessoais conforme a LGPD: dados coletados, finalidades, compartilhamento, retenção, cookies e direitos do titular.`,
    caminho: '/privacidade',
    trilha: 'Política de Privacidade',
  },
  titulo: 'Política de Privacidade',
  versao: versaoLegal,
  introducao: `Esta política explica como a ${dadosEmpresa.razaoSocial}, responsável pelo ${marca.produto}, trata dados pessoais no app, na API, nas landings de verificação e neste site, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018) e o Marco Civil da Internet.`,
  secoes: [
    {
      titulo: '1. Quem é o responsável',
      paragrafos: [
        `O controlador dos dados é a ${identificacaoEmpresa}.`,
        `O encarregado pelo tratamento de dados pessoais é a própria ${dadosEmpresa.razaoSocial}. ${contatoLegal}`,
      ],
    },
    {
      titulo: '2. Dados que tratamos',
      itens: [
        'Cadastro: nome, e-mail, senha (guardada só em forma irreversível) e CPF ou CNPJ; no login com Google, nome e e-mail informados pelo Google.',
        'Organização: nome, documento, e-mail de contato, telefone e membros da equipe com os seus perfis.',
        'Pedidos: número obtido, nível, horários de cada etapa, texto do SMS e código recebido.',
        'Carteira: recargas, lançamentos e identificação dos pagamentos Pix.',
        'Integração com a Meta: identificadores de BMs, WABAs e números e tokens de acesso, guardados criptografados.',
        'Landings de verificação: dados e imagens da empresa informados no formulário.',
        'Registros de acesso e de segurança: endereço IP, data e hora, e trilha de auditoria de ações de dinheiro, permissões e chaves de API.',
        'Site: preferência de cookies e, só com o seu consentimento, dados de navegação do Google Analytics.',
      ],
    },
    {
      titulo: '3. Para que usamos',
      itens: [
        'Prestar o serviço: criar a conta, processar pedidos, recargas, ativações e landings.',
        'Segurança e prevenção a fraude: verificação em duas etapas, proteção contra robôs, limites de uso e auditoria.',
        'Comunicação: e-mails de confirmação de cadastro, redefinição de senha, convites, recarga confirmada e alertas de segurança.',
        'Cumprir obrigações legais, como a guarda de registros de acesso e de registros financeiros.',
        'Medir o uso do site, somente com consentimento.',
      ],
    },
    {
      titulo: '4. Bases legais',
      paragrafos: [
        'Execução de contrato para prestar o serviço contratado; cumprimento de obrigação legal para a guarda de registros; legítimo interesse para a segurança da plataforma e a prevenção a fraude; e consentimento para os cookies de medição do site, que pode ser revogado a qualquer momento.',
      ],
    },
    {
      titulo: '5. Com quem compartilhamos',
      itens: [
        'Mercado Pago, para gerar e confirmar os pagamentos Pix.',
        'Fornecedores de números, apenas o necessário para obter o número e receber o SMS.',
        'Meta, quando você conecta uma BM ou ativa um número numa WABA.',
        'Google, no login com Google e, se você consentir, no Google Analytics do site.',
        'Cloudflare, na verificação contra robôs do cadastro e do login.',
        'Serviços de envio de e-mail, armazenamento de arquivos e hospedagem usados para operar a plataforma.',
      ],
      paragrafos: [
        'Alguns desses fornecedores podem processar dados fora do Brasil. Nesses casos, a transferência segue as hipóteses e as garantias previstas na LGPD.',
      ],
    },
    {
      titulo: '6. Por quanto tempo guardamos',
      itens: [
        'Texto do SMS e código recebido: 30 dias após o recebimento; depois são apagados, e os demais dados do pedido continuam no histórico.',
        'Registros de acesso: 6 meses, conforme o Marco Civil da Internet.',
        'Registros financeiros: 5 anos.',
        'Tokens da Meta: até você desconectar a BM, quando são apagados.',
        'Preferência de cookies do site: 6 meses, quando a escolha é pedida de novo.',
      ],
    },
    {
      titulo: '7. Cookies e medição neste site',
      itens: [
        'Necessário: a sua escolha sobre cookies, guardada no próprio navegador.',
        'Medição (opcional): cookies do Google Analytics 4, carregados só depois que você aceita. Nenhum dado pessoal, como e-mail, telefone ou documento, é enviado ao Google Analytics.',
        'Sinais de publicidade ficam sempre desativados.',
        'Você pode mudar a escolha a qualquer momento em "Preferências de cookies", no rodapé. Ao recusar, os cookies de medição são apagados.',
      ],
    },
    {
      titulo: '8. Segurança',
      paragrafos: [
        'Usamos conexão criptografada, criptografia dos segredos de integrações, verificação em duas etapas, controle de acesso por perfil, registros com mascaramento de dados sensíveis e trilha de auditoria.',
      ],
    },
    {
      titulo: '9. Seus direitos',
      itens: [
        'Confirmar se tratamos os seus dados e acessá-los.',
        'Corrigir dados incompletos, inexatos ou desatualizados.',
        'Pedir anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a LGPD.',
        'Pedir a portabilidade dos dados.',
        'Saber com quem os dados são compartilhados.',
        'Revogar o consentimento e ser informado sobre as consequências de não consentir.',
      ],
      paragrafos: [
        `Para exercer esses direitos, fale com o encarregado. ${contatoLegal} Respondemos em até 15 dias.`,
        'Alguns dados precisam ser mantidos pelos prazos legais mesmo após um pedido de eliminação.',
      ],
    },
    {
      titulo: '10. Como pedir a exclusão dos seus dados',
      itens: [
        `Dados da integração com a Meta: no app do ${marca.produto}, desconecte a BM em Integrações. Os tokens de acesso da Meta são apagados na desconexão.`,
        `Conta e demais dados: envie o pedido para ${dadosEmpresa.email}, a partir do e-mail cadastrado, com o assunto "Exclusão de dados ${marca.produto}". Confirmamos o pedido e concluímos a exclusão em até 15 dias.`,
        'Ficam guardados só os dados que a lei obriga a manter, pelos prazos da seção 6, como registros de acesso e registros financeiros.',
      ],
    },
    {
      titulo: '11. Alterações',
      paragrafos: [
        'Esta política pode ser atualizada. A data da versão vigente aparece no topo desta página.',
      ],
    },
  ],
};
