export interface MethodologyPillar {
  number: string;
  title: string;
  description: string;
}

export interface TrainingService {
  id: string;
  tag: string;
  title: string;
  description: string;
  featured?: boolean;
  deliverables: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// Ajuste em 1 linha caso o PO confirme inclusão do 9º dígito (ex.: '5561999993632')
export const WHATSAPP_DIGITS = '556199993632';
export const WHATSAPP_DISPLAY = '+55 61 9999-3632';

// Preencha apenas com o usuário sem '@' (ex.: 'treinadortiagoaugusto') após confirmação oficial do PO
export const INSTAGRAM_HANDLE: string | null = null;

export function buildWhatsAppUrl(message: string, phoneDigits: string = WHATSAPP_DIGITS): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildInstagramUrl(handle: string | null = INSTAGRAM_HANDLE): string | null {
  if (!handle) return null;
  const cleanHandle = handle.trim().replace(/^@+/, '');
  return cleanHandle ? `https://instagram.com/${cleanHandle}` : null;
}

const DEFAULT_WHATSAPP_MESSAGE =
  'Olá Tiago! Vi seu portfólio oficial e gostaria de conversar sobre acompanhamento de treino.';

export const TRAINER_PROFILE = {
  brandName: 'Treinador Tiago Augusto',
  shortName: 'Tiago Augusto',
  roleTitle: 'Personal Trainer',
  badge: 'Personal Trainer · Biomecânica & Alta Performance',
  heroHeadline: 'Treine com método.',
  heroHighlight: 'Evolua com precisão.',
  heroSubheadline:
    'Prescrição individualizada, execução biomecânica refinada e acompanhamento próximo para transformar consistência em força, hipertrofia e condicionamento real.',
  highlights: [
    { label: 'Foco técnico', value: 'Biomecânica Aplicada' },
    { label: 'Formato', value: 'Presencial & Online' },
    { label: 'Direção', value: 'Evolução Mensurável' },
  ],
  about: {
    eyebrow: 'Sobre o Treinador',
    heading: 'Vivência esportiva aliada à ciência do treinamento',
    paragraphs: [
      'A trajetória de Tiago Augusto nasce dentro do esporte competitivo — onde disciplina, preparo físico e atenção aos detalhes fazem diferença entre estagnar e evoluir de verdade.',
      'Como Personal Trainer, traduz essa vivência em treinos sob medida: cada exercício tem propósito claro, controle de cadência, picos de isometria e progressão planejada para o seu corpo e sua rotina.',
      'Sem fórmulas genéricas: o objetivo é construir resultados consistentes, seguros e sustentáveis para iniciantes, praticantes intermediários e atletas amadores.',
    ],
    credentials: [
      { label: 'Atuação', value: 'Treinamento Presencial e Consultoria Online' },
      { label: 'Especialidades', value: 'Hipertrofia, Força, Condicionamento e Biomecânica' },
      { label: 'Registro CREF', value: 'Em atualização pelo PO (informação oficial em breve)' },
      { label: 'Região de atendimento', value: 'Presencial (DF / sob consulta) · Online para todo o Brasil' },
    ],
  },
  methodology: {
    eyebrow: 'Metodologia',
    heading: 'Quatro pilares para sair do treino genérico',
    intro:
      'Cada sessão é estruturada para maximizar estímulo muscular, proteger articulações e entregar progresso visível semana após semana.',
    pillars: [
      {
        number: '01',
        title: 'Biomecânica Aplicada',
        description:
          'Ajuste preciso de amplitude, alinhamento articular, fase excêntrica controlada e picos de isometria para extrair o máximo de cada repetição.',
      },
      {
        number: '02',
        title: 'Periodização Individualizada',
        description:
          'Volume, intensidade e seleção de exercícios desenhados para o seu nível atual, histórico de lesões, equipamentos disponíveis e tempo real na semana.',
      },
      {
        number: '03',
        title: 'Acompanhamento Próximo',
        description:
          'Correções técnicas contínuas, feedback de execução e ajustes rápidos conforme sua resposta física e evolução de cargas.',
      },
      {
        number: '04',
        title: 'Consistência e Métrica',
        description:
          'Metas realistas, registro de progressão e rotina sustentável para você manter resultados sem depender de motivação passageira.',
      },
    ] satisfies MethodologyPillar[],
  },
  services: {
    eyebrow: 'Modalidades',
    heading: 'Escolha o formato ideal para o seu momento',
    intro:
      'Formatos flexíveis com o mesmo rigor técnico — do acompanhamento presencial lado a lado à consultoria online estruturada.',
    items: [
      {
        id: 'presencial',
        tag: 'Acompanhamento 1:1',
        title: 'Treinamento Presencial',
        description:
          'Sessões individuais com supervisão completa de postura, cadência, carga e segurança em cada série.',
        deliverables: [
          'Avaliação inicial de objetivos e padrão de movimento',
          'Correção biomecânica em tempo real durante todo o treino',
          'Progressão semanal de cargas e controle de volume',
          'Ajustes imediatos para conforto articular e performance',
        ],
        ctaLabel: 'Consultar horários presenciais',
        whatsappMessage:
          'Olá Tiago! Tenho interesse no Treinamento Presencial 1:1 e gostaria de consultar horários disponíveis.',
      },
      {
        id: 'consultoria-online',
        tag: 'Mais procurado',
        title: 'Consultoria Online',
        description:
          'Planejamento completo para treinar na sua academia ou em casa com direção técnica clara e suporte contínuo.',
        featured: true,
        deliverables: [
          'Planilha periodizada sob medida para sua rotina semanal',
          'Orientações de execução, cadência e intensidade por exercício',
          'Revisão periódica de evolução e ajustes de treino',
          'Canal direto de acompanhamento com o treinador',
        ],
        ctaLabel: 'Quero a consultoria online',
        whatsappMessage:
          'Olá Tiago! Gostaria de saber como funciona a Consultoria Online de treinamento.',
      },
      {
        id: 'avaliacao',
        tag: 'Direcionamento estratégico',
        title: 'Avaliação & Periodização',
        description:
          'Diagnóstico técnico para destravar platôs, reorganizar sua divisão de treinos e corrigir pontos fracos.',
        deliverables: [
          'Análise detalhada da rotina e histórico de treino atual',
          'Mapeamento de desequilíbrios e prioridades musculares',
          'Estruturação de ciclo de 4 a 8 semanas com metas claras',
          'Recomendações práticas de aquecimento e mobilidade',
        ],
        ctaLabel: 'Solicitar avaliação',
        whatsappMessage:
          'Olá Tiago! Quero agendar uma Avaliação & Periodização para evoluir meus treinos.',
      },
    ] satisfies TrainingService[],
  },
  faq: {
    eyebrow: 'Dúvidas Frequentes',
    heading: 'Perguntas comuns antes de começar',
    items: [
      {
        question: 'Preciso já ter experiência na academia para começar?',
        answer:
          'Não. O treinamento é adaptado ao seu ponto de partida — desde quem está começando do zero e quer aprender a executar cada movimento com segurança até quem já treina há anos e busca quebrar platôs.',
      },
      {
        question: 'Qual a diferença entre o Treinamento Presencial e a Consultoria Online?',
        answer:
          'No presencial, o Tiago acompanha cada sessão lado a lado corrigindo postura, amplitude e carga em tempo real. Na consultoria online, você recebe toda a periodização individualizada, orientações técnicas e revisões periódicas para treinar no seu horário e na sua academia.',
      },
      {
        question: 'Com que frequência o treino é atualizado?',
        answer:
          'A periodização acompanha sua evolução de cargas, recuperação e rotina. Os ciclos são revisados periodicamente para garantir progressão contínua sem trocar exercícios sem necessidade.',
      },
      {
        question: 'É possível treinar mesmo tendo pouco tempo na semana?',
        answer:
          'Sim. A estrutura é montada com base na sua disponibilidade real (por exemplo, 3 a 5 dias por semana), priorizando exercícios de alto retorno para que você consiga manter constância.',
      },
      {
        question: 'Como funciona o primeiro passo para iniciar o acompanhamento?',
        answer:
          'Basta chamar no WhatsApp para solicitar uma avaliação inicial. Levantamos seus objetivos, histórico físico, disponibilidade e preferências para indicar o formato ideal e montar o plano sob medida.',
      },
    ] satisfies FaqItem[],
  },
  contact: {
    eyebrow: 'Próximo Passo',
    heading: 'Pronto para elevar o nível do seu treino?',
    description:
      'Fale diretamente com o Treinador Tiago Augusto pelo WhatsApp para alinhar seu objetivo, rotina e melhor formato de acompanhamento.',
    whatsappDisplay: WHATSAPP_DISPLAY,
    whatsappHref: buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE),
    instagramHref: buildInstagramUrl(INSTAGRAM_HANDLE),
    instagramPendingNote:
      'Link oficial do Instagram será exibido assim que o @ for confirmado pelo PO.',
  },
} as const;
