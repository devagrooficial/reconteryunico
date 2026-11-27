// ─────────────────────────────────────────────────────────────
// DADOS DA EMPRESA — edite só este arquivo para trocar contatos.
// Tudo marcado com [PREENCHER] ainda depende do cliente.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Recontery',
  tradeName: 'Recontery Finance',
  legalName: 'Recontery Soluções Financeiras LTDA',
  cnpj: '69.202.194/0001-04',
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
    street: 'Avenida Isaac Póvoas, 586',
    district: 'Centro-Norte',
    city: 'Cuiabá',
    state: 'MT',
    zip: '78005-340',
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

// Ex.: "Avenida Isaac Póvoas, 586, Centro-Norte, Cuiabá/MT, CEP 78005-340"
export function fullAddress() {
  const a = site.address;
  return `${a.street}, ${a.district}, ${a.city}/${a.state}, CEP ${a.zip}`;
}

export function whatsappLink(message = 'Olá! Quero fazer uma simulação de crédito com a Recontery.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
