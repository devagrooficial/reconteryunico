export interface Service {
  slug: string;
  name: string;
  short: string;
  audience: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  benefits: { title: string; text: string }[];
  documents: string[];
  faq: { q: string; a: string }[];
  profile: string; // valor usado no formulário
  icon: string; // nome do ícone em components/Icon.astro
}

const baseDocs = [
  'Documento oficial com foto (RG ou CNH)',
  'CPF',
  'Comprovante de residência recente',
];

export const services: Service[] = [
  {
    slug: 'servidor-publico',
    name: 'Consignado para servidor público',
    short: 'Servidor público',
    audience: 'Servidores federais, estaduais e municipais, ativos ou inativos',
    summary:
      'Parcelas descontadas direto no contracheque e taxas menores que as do crédito pessoal.',
    seoTitle: 'Empréstimo consignado para servidor público',
    seoDescription:
      'Crédito consignado para servidores federais (SIAPE), estaduais e municipais. Compare bancos e veja parcela, prazo e CET antes de contratar.',
    headline: 'Consignado para servidor público, com a parcela que cabe no seu contracheque',
    intro:
      'Se você é servidor federal, estadual ou municipal, pode usar sua margem consignável para conseguir crédito com taxas mais baixas. Nós comparamos as condições dos bancos que atendem o seu convênio e mostramos tudo antes de você decidir.',
    benefits: [
      { title: 'Taxas menores', text: 'O desconto em folha reduz o risco para o banco, e isso aparece na taxa.' },
      { title: 'Prazos longos', text: 'Parcelas diluídas em mais meses, conforme as regras do seu convênio.' },
      { title: 'Portabilidade e refinanciamento', text: 'Analisamos se vale trazer um contrato atual para condições melhores.' },
    ],
    documents: [...baseDocs, 'Último contracheque', 'Dados do órgão e matrícula'],
    faq: [
      {
        q: 'Atendem servidores de qualquer órgão?',
        a: 'Atendemos os convênios em que nossos bancos parceiros operam. Envie o nome do seu órgão e verificamos na hora.',
      },
      {
        q: 'O que é margem consignável?',
        a: 'É a parte do salário que a lei permite comprometer com parcelas descontadas em folha. Consultamos a sua margem disponível antes de qualquer proposta.',
      },
    ],
    profile: 'Servidor público',
    icon: 'predio',
  },
  {
    slug: 'aposentado-inss',
    name: 'Consignado para aposentados e pensionistas do INSS',
    short: 'Aposentado e pensionista INSS',
    audience: 'Aposentados e pensionistas do INSS',
    summary: 'Parcela fixa descontada no benefício, sem boleto e sem surpresa no fim do mês.',
    seoTitle: 'Empréstimo consignado para aposentados e pensionistas do INSS',
    seoDescription:
      'Consignado INSS com atendimento humano e sem pressa. Veja parcela, prazo e Custo Efetivo Total antes de assinar. Simulação gratuita.',
    headline: 'Consignado INSS explicado com calma, do jeito que você merece',
    intro:
      'Aposentados e pensionistas do INSS podem contratar crédito com parcela descontada direto no benefício. Um consultor explica cada número por telefone ou WhatsApp, sem pressa e sem pressão.',
    benefits: [
      { title: 'Juros dentro do teto legal', text: 'O consignado INSS tem limite máximo de juros definido pelo governo.' },
      { title: 'Sem boleto', text: 'A parcela é descontada automaticamente no benefício.' },
      { title: 'Atendimento humano', text: 'Você fala com uma pessoa, e pode pedir para um familiar acompanhar.' },
    ],
    documents: [...baseDocs, 'Extrato do benefício (pelo app ou site Meu INSS)'],
    faq: [
      {
        q: 'Preciso ir até algum lugar?',
        a: 'Não. Simulação, envio de documentos e assinatura são feitos pelo celular. Se precisar, um familiar pode ajudar.',
      },
      {
        q: 'Vocês ligam oferecendo empréstimo?',
        a: 'Só entramos em contato quando você pede uma simulação. Desconfie de ligações e mensagens que você não solicitou.',
      },
    ],
    profile: 'Aposentado ou pensionista INSS',
    icon: 'usuario',
  },
  {
    slug: 'bpc-loas',
    name: 'Consignado para beneficiários do BPC/LOAS',
    short: 'BPC/LOAS',
    audience: 'Quem recebe o Benefício de Prestação Continuada, inclusive por representante legal',
    summary:
      'Crédito para quem recebe o BPC, também por meio de representante legal. Orientamos cada etapa.',
    seoTitle: 'Empréstimo consignado BPC/LOAS',
    seoDescription:
      'Crédito consignado para beneficiários do BPC/LOAS, inclusive com representante legal. Orientação em todas as etapas e simulação gratuita.',
    headline: 'Recebe o BPC/LOAS? Você também pode ter acesso ao consignado',
    intro:
      'Beneficiários do Benefício de Prestação Continuada podem contratar crédito consignado, diretamente ou por meio do representante legal. Explicamos as regras e cuidamos da papelada com você.',
    benefits: [
      { title: 'Representante legal aceito', text: 'Quando o benefício tem representante, ele conduz a contratação.' },
      { title: 'Parcela no benefício', text: 'Desconto automático, sem boleto para lembrar.' },
      { title: 'Orientação completa', text: 'Mostramos o valor líquido e o impacto da parcela no orçamento.' },
    ],
    documents: [
      ...baseDocs,
      'Extrato do benefício',
      'Documento do representante legal e comprovante da representação, quando houver',
    ],
    faq: [
      {
        q: 'O representante legal pode contratar?',
        a: 'Sim, desde que apresente o documento que comprova a representação. As regras finais são do banco.',
      },
      {
        q: 'Contratar o consignado afeta o benefício?',
        a: 'A parcela é descontada do valor recebido todo mês até o fim do contrato. Por isso mostramos exatamente quanto sobra antes de você decidir.',
      },
    ],
    profile: 'Beneficiário BPC/LOAS',
    icon: 'coracao',
  },
  {
    slug: 'previdenciario',
    name: 'Consignado previdenciário para servidor federal',
    short: 'Previdenciário',
    audience: 'Servidores públicos federais com idade acima do limite dos bancos tradicionais',
    summary:
      'Para servidores federais que passaram do limite de idade aceito pelos bancos tradicionais.',
    seoTitle: 'Consignado previdenciário para servidor federal acima do limite de idade',
    seoDescription:
      'Linha de crédito previdenciária para servidores federais com idade acima dos limites dos bancos. Simulação gratuita e atendimento humano.',
    headline: 'Passou do limite de idade dos bancos? Ainda existe crédito para você',
    intro:
      'Muitos bancos recusam servidores federais a partir de certa idade. O consignado previdenciário é uma linha pensada justamente para esse perfil, com desconto em folha e condições claras.',
    benefits: [
      { title: 'Feito para o seu perfil', text: 'Uma alternativa quando o banco tradicional diz não por causa da idade.' },
      { title: 'Desconto em folha', text: 'Parcelas automáticas no contracheque ou no benefício.' },
      { title: 'Sem letras miúdas', text: 'Todos os custos aparecem na proposta antes da assinatura.' },
    ],
    documents: [...baseDocs, 'Último contracheque ou extrato de pagamento'],
    faq: [
      {
        q: 'Qual é a idade máxima?',
        a: 'Varia conforme a instituição e o prazo do contrato. Informe sua idade na simulação e indicamos as opções disponíveis.',
      },
      {
        q: 'Serve para servidores estaduais e municipais?',
        a: 'Esta linha é voltada a servidores federais. Para outros vínculos, veja o consignado para servidor público.',
      },
    ],
    profile: 'Servidor federal acima do limite de idade',
    icon: 'calendario',
  },
  {
    slug: 'fgts',
    name: 'Antecipação do saque-aniversário FGTS',
    short: 'Saque-aniversário FGTS',
    audience: 'Trabalhadores com saldo no FGTS',
    summary: 'Receba de uma vez os próximos saques-aniversário do FGTS, sem parcelas mensais.',
    seoTitle: 'Antecipação do saque-aniversário FGTS',
    seoDescription:
      'Antecipe os próximos saques-aniversário do FGTS e receba de uma vez, sem parcela mensal. Veja quanto pode receber com simulação gratuita.',
    headline: 'Antecipe o saque-aniversário do FGTS e receba sem parcelas mensais',
    intro:
      'Se você tem saldo no FGTS, pode receber hoje os valores dos próximos saques-aniversário. O banco recebe direto do FGTS na data de cada saque, então nada sai do seu salário.',
    benefits: [
      { title: 'Sem parcela no mês', text: 'O pagamento sai do próprio FGTS, nas datas dos saques.' },
      { title: 'Dinheiro rápido', text: 'Após a autorização no app FGTS, a liberação costuma ser ágil.' },
      { title: 'Vale para negativados', text: 'A garantia é o saldo do FGTS, por isso a análise é diferente.' },
    ],
    documents: [
      'Documento oficial com foto e CPF',
      'Adesão ao saque-aniversário no app FGTS',
      'Autorização do banco parceiro no app FGTS (ajudamos você)',
    ],
    faq: [
      {
        q: 'Quantos anos posso antecipar?',
        a: 'Depende do saldo e das regras vigentes do banco. Na simulação mostramos quantos períodos e o valor líquido.',
      },
      {
        q: 'Perco o saque-rescisão?',
        a: 'Quem adere ao saque-aniversário deixa de sacar o saldo total em caso de demissão sem justa causa, mantendo a multa de 40%. Explicamos essa regra antes de você aderir.',
      },
    ],
    profile: 'Trabalhador CLT com FGTS',
    icon: 'carteira',
  },
];

export const generalFaq = [
  {
    q: 'Quem pode contratar?',
    a: 'Servidores públicos, aposentados e pensionistas do INSS, beneficiários do BPC/LOAS e trabalhadores com saldo no FGTS, conforme as regras de cada banco e convênio.',
  },
  { q: 'Preciso pagar algo para simular?', a: 'Não. A simulação é gratuita e sem compromisso.' },
  {
    q: 'Quem está negativado pode contratar?',
    a: 'No consignado a parcela é descontada direto na folha ou no benefício, então muitos bancos aceitam. A aprovação final é sempre do banco.',
  },
  {
    q: 'Qual é a taxa de juros?',
    a: 'Depende do seu perfil, do convênio e do banco, sempre dentro dos tetos legais. Você recebe a taxa e o Custo Efetivo Total antes de assinar.',
  },
  {
    q: 'Como pago as parcelas?',
    a: 'No consignado, o desconto é automático no contracheque ou benefício. Na antecipação do FGTS não há parcela: o banco recebe direto do saque-aniversário.',
  },
  {
    q: 'Em quanto tempo o dinheiro cai?',
    a: 'Após a aprovação do banco, normalmente em poucos dias úteis. A antecipação do FGTS costuma ser mais rápida.',
  },
  {
    q: 'A Recontery é um banco?',
    a: 'Não. Somos correspondente bancário: intermediamos a contratação com instituições financeiras autorizadas pelo Banco Central.',
  },
];

export const profiles = services.map((s) => s.profile);
export const amounts = ['Até R$ 5 mil', 'R$ 5 mil a R$ 20 mil', 'R$ 20 mil a R$ 50 mil', 'Acima de R$ 50 mil', 'Ainda não sei'];
