export const CHECKOUT_URL = 'https://pay.cakto.com.br/3bycxty_1458475';

export const MASCOT_IMAGES = {
  hero: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.13.49_0e6614d5.jpeg',
    alt: 'Mascote do Resolve em Casa apontando para o aplicativo no celular com caixa de ferramentas na bancada',
  },
  shower: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_01.15.52_bf86d5ac.jpeg',
    alt: 'Mascote no banheiro com chave de fenda, resistência de chuveiro e guia passo a passo no celular',
  },
  appOverview: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.14.38_9b6b9ef1.jpeg',
    alt: 'Mascote dentro de casa mostrando as funções do aplicativo Resolve em Casa na tela do celular',
  },
  tvMount: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.13.58_871852d0.jpeg',
    alt: 'Mascote instalando TV na parede com furadeira e nível de bolha enquanto o casal observa satisfeito',
  },
  finalThumbsUp: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.13.59_cbd6b22c.jpeg',
    alt: 'Mascote segurando o celular com o aplicativo aberto e fazendo sinal de positivo',
  },
} as const;

export interface AppFeature {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'camera'
    | 'shoppingCart'
    | 'siren'
    | 'bookOpen'
    | 'graduationCap'
    | 'wrench'
    | 'shieldAlert'
    | 'ruler';
}

export const APP_FEATURES: AppFeature[] = [
  {
    id: 'scanner',
    title: 'Scanner de problemas',
    description:
      'Envie foto ou vídeo do defeito para identificar o problema e abrir o passo a passo certo.',
    iconName: 'camera',
  },
  {
    id: 'shopping',
    title: 'Lista de compras inteligente',
    description:
      'Mostra o nome técnico e a medida exata da peça para você não voltar da loja com o item errado.',
    iconName: 'shoppingCart',
  },
  {
    id: 'sos',
    title: 'Modo SOS emergência',
    description:
      'Estourou um cano, caiu a energia ou quebrou a chave? Começa mandando fechar o registro ou desligar o disjuntor.',
    iconName: 'siren',
  },
  {
    id: 'comics',
    title: 'Guias em quadrinhos',
    description:
      '9 guias passo a passo com um quadro por tela para acompanhar no celular sem se perder.',
    iconName: 'bookOpen',
  },
  {
    id: 'courses',
    title: 'Trilhas de cursos',
    description:
      'Elétrica, hidráulica, paredes e fixação, marcenaria e pintura explicadas de forma direta.',
    iconName: 'graduationCap',
  },
  {
    id: 'inventory',
    title: 'Casa e ferramentas em dia',
    description:
      'Inventário da casa, lembretes de manutenção e caixa de ferramentas virtual para saber o que você já tem.',
    iconName: 'wrench',
  },
  {
    id: 'risk',
    title: 'Termômetro de risco',
    description:
      'Indica com clareza quando é seguro fazer você mesmo e quando o certo é chamar um profissional.',
    iconName: 'shieldAlert',
  },
  {
    id: 'pocket',
    title: 'Ferramentas de bolso e voz',
    description:
      'Nível de bolha e régua no celular, modo mãos sujas por comando de voz e guias offline para emergências.',
    iconName: 'ruler',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01.',
    title: 'Pague no checkout seguro',
    description:
      'Finalize a compra única de R$ 14,90 na Cakto em menos de um minuto, por Pix ou cartão.',
  },
  {
    step: '02.',
    title: 'Receba o acesso no seu e-mail',
    description:
      'Assim que o pagamento é confirmado, seu link e acesso chegam direto na sua caixa de entrada.',
  },
  {
    step: '03.',
    title: 'Abra no celular e resolva hoje',
    description:
      'Entre no app sem pagar nada a mais lá dentro e já encare o primeiro reparo com segurança.',
  },
];

export const PRICE_INCLUDES = [
  'Scanner de problemas por foto ou vídeo',
  'Lista de compras com nome técnico e medida exata',
  'Modo SOS emergência (elétrica, água e fechadura)',
  '9 guias em quadrinhos, um quadro por tela',
  'Trilhas de elétrica, hidráulica, fixação, marcenaria e pintura',
  'Termômetro de risco, nível, régua, voz e guias offline',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Preciso saber alguma coisa de obra?',
    answer:
      'Não. Os guias foram feitos para quem nunca pegou numa furadeira. Tudo é explicado em linguagem simples, um passo por tela, sempre começando pelo básico de segurança — como desligar o disjuntor ou fechar o registro.',
  },
  {
    question: 'Funciona no meu celular?',
    answer:
      'Sim. O app roda direto no celular (Android ou iPhone), com letras grandes para acompanhar de longe durante o reparo, comando de voz para não sujar a tela e guias salvos para emergências offline.',
  },
  {
    question: 'Como recebo o acesso?',
    answer:
      'Logo após a confirmação do pagamento de R$ 14,90 na Cakto, você recebe um e-mail com o link para entrar no Resolve em Casa. Lá dentro já está tudo liberado, sem cobrança extra.',
  },
  {
    question: 'E se eu não conseguir fazer um reparo?',
    answer:
      'Antes de começar, o Termômetro de Risco avisa se aquele serviço é simples para fazer em casa ou se exige um profissional. Se notar algo fora do padrão ou perigoso, o próprio app orienta a parar e chamar um especialista.',
  },
  {
    question: 'Tem garantia?',
    answer:
      'Sim. Você tem garantia incondicional de 7 dias pela plataforma Cakto. Se acessar o aplicativo e decidir não ficar por qualquer motivo, devolvemos 100% dos R$ 14,90 sem burocracia.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  city: string;
  repair: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rafael-chuveiro',
    name: 'Rafael Mendes',
    initials: 'RM',
    city: 'Campinas, SP',
    repair: 'Chuveiro elétrico',
    quote:
      'O chuveiro queimou bem numa noite fria. Segui o passo a passo no celular, desliguei o disjuntor certinho e troquei a resistência em 15 minutos sem gastar com visita.',
  },
  {
    id: 'lucas-pia',
    name: 'Lucas Ferreira',
    initials: 'LF',
    city: 'Belo Horizonte, MG',
    repair: 'Sifão da pia',
    quote:
      'A pia da cozinha começou a vazar embaixo e eu ia chamar alguém. A lista inteligente mostrou o nome e a medida exata da peça; comprei certo de primeira e resolvi.',
  },
  {
    id: 'thiago-tv',
    name: 'Thiago Almeida',
    initials: 'TA',
    city: 'Curitiba, PR',
    repair: 'TV na parede',
    quote:
      'Tinha receio de furar torto ou errar a bucha. Usei o nível direto no aplicativo junto com o guia de fixação e deixei a TV de 55" alinhada na sala.',
  },
  {
    id: 'bruno-torneira',
    name: 'Bruno Costa',
    initials: 'BC',
    city: 'Rio de Janeiro, RJ',
    repair: 'Torneira pingando',
    quote:
      'Moro sozinho faz pouco tempo e não entendia nada de hidráulica. Os quadros curtos na tela me deram confiança para fechar o registro e trocar o reparo da torneira.',
  },
];

