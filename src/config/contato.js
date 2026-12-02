// ============================================================
// DADOS DE CONTATO — edite aqui e o site inteiro é atualizado.
// ============================================================

export const CONTATO = {
  // WhatsApp: só números, com DDI 55 + DDD + número. Ex.: 5521999998888
  whatsapp: '5500000000000',
  // Como o número aparece escrito na página de contato
  whatsappExibicao: '(00) 00000-0000',
  // Mensagem que já vem escrita quando a pessoa abre o WhatsApp
  mensagemWhatsapp:
    'Olá, Kelly! Vim pelo site do Instituto PSI&DH e gostaria de mais informações.',

  email: 'contato@institutopsidh.com.br',
  instagram: 'institutopsidh', // sem o @

  // Link da landing page de agendamento (a página dos anúncios)
  paginaAgendamento: 'https://link-da-landing-page.com.br',

  atendimento: 'Cidade – UF  ·  presencial e online',
  crp: 'CRP 00/00000',
}

export function linkWhatsapp(mensagem = CONTATO.mensagemWhatsapp) {
  return `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

export const linkInstagram = `https://www.instagram.com/${CONTATO.instagram}/`
export const linkEmail = `mailto:${CONTATO.email}`
