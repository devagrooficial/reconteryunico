// ─────────────────────────────────────────────────────────────
// DADOS DA EMPRESA — edite só este arquivo para trocar contatos.
// Tudo marcado com [PREENCHER] ainda depende do cliente.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Recontery',
  legalName: '[PREENCHER] Recontery Ltda',
  cnpj: '00.000.000/0001-00', // [PREENCHER]
  slogan: 'Crédito consignado com clareza, do primeiro contato à última parcela.',
  description:
    'Correspondente bancário especializado em crédito consignado para servidores públicos, aposentados e pensionistas do INSS, BPC/LOAS e antecipação do saque-aniversário FGTS. Simulação gratuita.',

  // Somente números, com DDI 55 + DDD. Ex.: 5565999999999
  whatsapp: '5565999999999', // [PREENCHER]
  whatsappDisplay: '(65) 99999-9999', // [PREENCHER]
  phone: '0800 000 0000', // [PREENCHER]
  phoneHref: 'tel:08000000000', // [PREENCHER]
  email: 'contato@recontery.com.br', // [PREENCHER]
  hrEmail: 'rh@recontery.com.br', // [PREENCHER]

  address: {
    street: '[PREENCHER] Rua, número, sala',
    district: '[PREENCHER] Bairro',
    city: 'Cuiabá', // [PREENCHER]
    state: 'MT', // [PREENCHER]
    zip: '00000-000', // [PREENCHER]
  },

  dpo: {
    name: '[PREENCHER] Nome do encarregado',
    email: 'privacidade@recontery.com.br', // [PREENCHER]
  },

  hours: 'Segunda a sexta, das 8h às 18h',

  social: {
    instagram: '', // [PREENCHER] URL completa ou deixe vazio para ocultar
    facebook: '',
    linkedin: '',
  },

  // Números da faixa de confiança. Deixe value vazio para ocultar o item.
  stats: [
    { value: '', label: 'anos de experiência' }, // [PREENCHER] ex.: '10+'
    { value: '', label: 'clientes atendidos' }, // [PREENCHER] ex.: '15 mil'
    { value: '', label: 'bancos parceiros' }, // [PREENCHER] ex.: '12'
    { value: 'Todo o Brasil', label: 'atendimento digital' },
  ],

  // Somente bancos com contrato vigente e autorização de uso da marca.
  banks: [] as string[], // [PREENCHER] ex.: ['Banco A', 'Banco B']

  // Depoimentos REAIS e autorizados. Lista vazia = seção oculta.
  testimonials: [] as { name: string; city: string; text: string }[],
};

export function whatsappLink(message = 'Olá! Quero fazer uma simulação de crédito com a Recontery.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
