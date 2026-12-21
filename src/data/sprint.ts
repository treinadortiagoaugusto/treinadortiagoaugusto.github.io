export type StoryStatus = 'concluida' | 'em_andamento' | 'planejada';

export interface UserStory {
  code: string;
  issueNumber: number;
  issueUrl: string;
  title: string;
  summary: string;
  status: StoryStatus;
  prNumber?: number;
  prUrl?: string;
  criteria: string[];
}

export interface PoInputItem {
  id: string;
  label: string;
  detail: string;
  received: boolean;
  targetStories: string;
}

const REPO_URL = 'https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io';

export const SPRINT_META = {
  sprintName: 'Sprint 1 — Fundação, Dashboard e Portfólio v1',
  milestone: 'M1',
  poName: 'Tiago Augusto',
  producerName: 'Yure Mark',
  updatedAt: '2026-12-21',
  gateStatus: 'Aprovado',
  repoUrl: REPO_URL,
  siteUrl: 'https://treinadortiagoaugusto.github.io/',
} as const;

export const STATUS_LABELS: Record<StoryStatus, string> = {
  concluida: 'Concluída',
  em_andamento: 'Em andamento',
  planejada: 'Planejada',
};

export const USER_STORIES: UserStory[] = [
  {
    code: 'US-01',
    issueNumber: 1,
    issueUrl: `${REPO_URL}/issues/1`,
    title: 'Setup Astro + Tailwind, CI e Deploy GitHub Pages',
    summary: 'Base estática Astro v5 + Tailwind v4 com testes automatizados e deploy automático em main.',
    status: 'concluida',
    prNumber: 6,
    prUrl: `${REPO_URL}/pull/6`,
    criteria: [
      'npm test e npm run build verdes local e no GitHub Actions',
      'Site publicado automaticamente em treinadortiagoaugusto.github.io',
      'Proteção ativa contra exposição de credenciais ou arquivos brutos',
    ],
  },
  {
    code: 'US-02',
    issueNumber: 2,
    issueUrl: `${REPO_URL}/issues/2`,
    title: 'Dashboard Online de Acompanhamento da Sprint (/dashboard/)',
    summary: 'Painel público sem login com progresso da Sprint 1, links das Issues e checklist de insumos.',
    status: 'concluida',
    prNumber: 7,
    prUrl: `${REPO_URL}/pull/7`,
    criteria: [
      'Acesso direto em /dashboard/ sem login e com meta noindex',
      'Barra de progresso acessível, status de US-01 a US-05 e checklist do PO',
      'Layout responsivo validado em mobile (375px) e desktop (1440px)',
    ],
  },
  {
    code: 'US-03',
    issueNumber: 3,
    issueUrl: `${REPO_URL}/issues/3`,
    title: 'Identidade Visual Moderna, Hero e Seções Institucionais',
    summary: 'Hero de alto impacto, Sobre/CREF, Metodologia, Modalidades de treino e FAQ acessível.',
    status: 'concluida',
    prNumber: 8,
    prUrl: `${REPO_URL}/pull/8`,
    criteria: [
      'Hierarquia semântica completa e contrastes WCAG AA',
      'Lighthouse Performance ≥ 90 e Acessibilidade ≥ 90 em mobile e desktop',
      'Aprovação visual do produtor e do PO',
    ],
  },
  {
    code: 'US-04',
    issueNumber: 4,
    issueUrl: `${REPO_URL}/issues/4`,
    title: 'Pipeline de Mídia Otimizada e Galeria de Fotos e Vídeos',
    summary: 'Fotos em WebP/AVIF, vídeo biomecânico leve com poster e prova social sem CLS.',
    status: 'concluida',
    prNumber: 9,
    prUrl: `${REPO_URL}/pull/9`,
    criteria: [
      'Mídia otimizada (vídeos curtos < 5 MB ou embed externo) sem arquivos brutos no bundle',
      'Lazy loading fora da dobra com CLS < 0.1',
      'Galeria navegável por toque e teclado com autorização de imagem confirmada',
    ],
  },
  {
    code: 'US-05',
    issueNumber: 5,
    issueUrl: `${REPO_URL}/issues/5`,
    title: 'Conversão (WhatsApp e Instagram), SEO/OpenGraph e LGPD',
    summary: 'CTAs diretos para WhatsApp/Instagram, sitemap, JSON-LD, prévia social e aviso LGPD.',
    status: 'concluida',
    criteria: [
      'Links de WhatsApp com mensagem pré-preenchida e Instagram validados',
      'Lighthouse SEO ≥ 90, robots.txt, sitemap.xml e OpenGraph validados',
      'Zero erros no console e conformidade LGPD verificada',
    ],
  },
];

export const PO_INPUTS: PoInputItem[] = [
  {
    id: 'logo-ta',
    label: 'Logo oficial TA (Treinador Tiago Augusto)',
    detail: 'Recebida em alta resolução — paleta Preto #0A0A0A, Grafite #1F2024 e Vermelho #E11D23 definida.',
    received: true,
    targetStories: 'US-01 · US-03',
  },
  {
    id: 'fotos-iniciais',
    label: 'Pacote inicial de fotos (6 imagens)',
    detail: 'Fotos de corrida, consultoria com celular, troféus e retratos recebidos para curadoria e otimização.',
    received: true,
    targetStories: 'US-03 · US-04',
  },
  {
    id: 'video-crucifixo',
    label: 'Vídeo biomecânico de crucifixo na polia (3,5 MB) + frames técnicos',
    detail: 'Recebido abaixo do teto de 5 MB definido na ADR-0001, tratado em 2,0 MB com poster WebP.',
    received: true,
    targetStories: 'US-04',
  },
  {
    id: 'whatsapp-comercial',
    label: 'WhatsApp comercial (+55 61 9999-3632)',
    detail: 'Integrado nos CTAs do Hero, Modalidades, Contato e botão flutuante (ajuste de 1 linha caso o PO inclua o 9º dígito).',
    received: true,
    targetStories: 'US-05',
  },
  {
    id: 'instagram-oficial',
    label: '@ do Instagram oficial do Treinador Tiago Augusto',
    detail: 'Opcional para ativar o botão de Instagram e o campo sameAs no JSON-LD.',
    received: false,
    targetStories: 'US-05',
  },
  {
    id: 'bio-cref-servicos',
    label: 'Bio detalhada e número oficial do CREF',
    detail: 'Substitui o slot transparente de CREF na seção Sobre assim que confirmado pelo PO.',
    received: false,
    targetStories: 'US-03',
  },
  {
    id: 'autorizacao-lgpd',
    label: 'Autorização expressa para futuros depoimentos/fotos de alunos (LGPD)',
    detail: 'Necessária apenas quando o PO decidir publicar relatos ou fotos de terceiros no portfólio.',
    received: false,
    targetStories: 'US-04 · US-05',
  },
];

export function getSprintStats() {
  const total = USER_STORIES.length;
  const completed = USER_STORIES.filter((s) => s.status === 'concluida').length;
  const inProgress = USER_STORIES.filter((s) => s.status === 'em_andamento').length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const inputsReceived = PO_INPUTS.filter((i) => i.received).length;

  return {
    total,
    completed,
    inProgress,
    remaining: total - completed,
    percent,
    inputsReceived,
    inputsTotal: PO_INPUTS.length,
  };
}
