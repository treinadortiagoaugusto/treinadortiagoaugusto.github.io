import type { ImageMetadata } from 'astro';
import tiagoCorrendo from '../assets/galeria/tiago-correndo.webp';
import tiagoConsultoria from '../assets/galeria/tiago-consultoria.webp';
import tiagoTrofeu1 from '../assets/galeria/tiago-trofeu-1.webp';
import tiagoTrofeu2 from '../assets/galeria/tiago-trofeu-2.webp';

export interface BiomechanicsPhase {
  step: string;
  title: string;
  detail: string;
}

export interface GalleryPhoto {
  id: string;
  image: ImageMetadata;
  alt: string;
  category: string;
  title: string;
  caption: string;
}

export interface SocialProofPillar {
  label: string;
  title: string;
  detail: string;
}

export const BIOMECHANICS_VIDEO = {
  eyebrow: 'Análise Biomecânica na Prática',
  title: 'Crucifixo na Polia — Ênfase Peitoral Maior com Picos de Isometria',
  description:
    'Demonstração técnica de execução controlada priorizando tensão contínua no peitoral maior, estabilidade escapular e recrutamento sem compensação de trapézio.',
  src: '/media/crucifixo-polia.mp4',
  poster: '/media/crucifixo-poster.webp',
  width: 478,
  height: 850,
  duration: '0:17',
  phases: [
    {
      step: '01',
      title: 'Abertura e alinhamento articular',
      detail: 'Base firme, tronco levemente inclinado e cotovelos em semiflexão estável para alinhar as fibras do peitoral.',
    },
    {
      step: '02',
      title: 'Fase excêntrica controlada',
      detail: 'Alongamento cadenciado sem perder a estabilidade dos ombros, mantendo tensão mecânica constante.',
    },
    {
      step: '03',
      title: 'Pico de isometria na adução',
      detail: 'Contração voluntária sustentada no ponto de fechamento para maximizar o estímulo do peitoral maior.',
    },
    {
      step: '04',
      title: 'Controle de trapézio e escápulas',
      detail: 'Ombros deprimidos durante toda a série para evitar sobrecarga cervical e compensações desnecessárias.',
    },
  ] satisfies BiomechanicsPhase[],
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'correndo',
    image: tiagoCorrendo,
    alt: 'Treinador Tiago Augusto correndo ao ar livre em treino de condicionamento físico',
    category: 'Condicionamento',
    title: 'Performance e rotina ativa',
    caption: 'Disciplina aplicada na prática: condicionamento cardiovascular e consistência fora e dentro da academia.',
  },
  {
    id: 'consultoria',
    image: tiagoConsultoria,
    alt: 'Treinador Tiago Augusto realizando acompanhamento de consultoria online pelo celular',
    category: 'Consultoria Online',
    title: 'Acompanhamento próximo',
    caption: 'Feedback contínuo de execução, ajustes de carga e suporte direto para manter a evolução semanal.',
  },
  {
    id: 'trofeu-1',
    image: tiagoTrofeu1,
    alt: 'Treinador Tiago Augusto segurando troféu de campeonato esportivo',
    category: 'Trajetória Esportiva',
    title: 'Mentalidade competitiva',
    caption: 'Vivência real no esporte de competição traduzida em planejamento sério para cada objetivo.',
  },
  {
    id: 'trofeu-2',
    image: tiagoTrofeu2,
    alt: 'Treinador Tiago Augusto celebrando conquista esportiva com troféu',
    category: 'Resultados & Consistência',
    title: 'Foco em evolução mensurável',
    caption: 'Compromisso de longo prazo com técnica, constância e superação de metas reais.',
  },
];

export const SOCIAL_PROOF_PILLARS: SocialProofPillar[] = [
  {
    label: 'Correção Técnica',
    title: 'Ajuste de execução por vídeo e presencial',
    detail: 'Cada exercício é orientado com foco em biomecânica, amplitude segura e recrutamento muscular eficiente.',
  },
  {
    label: 'Acompanhamento Real',
    title: 'Progressão registrada semana a semana',
    detail: 'Cargas, volume e percepção de esforço revisados periodicamente para sair da estagnação.',
  },
  {
    label: 'Privacidade & LGPD',
    title: 'Relatos publicados apenas com autorização',
    detail: 'Resultados e depoimentos de alunos entram no portfólio somente após consentimento expresso de uso de imagem.',
  },
];
