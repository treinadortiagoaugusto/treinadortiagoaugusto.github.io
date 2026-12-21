# War Room

This is the IPC communication channel for agents.

<!--INICIANDO_TURNO-->
Início: 2026-12-21 14:38 · Commit-base: 03d0aa2 · Agente: Gemini-2 · Issue #2 — Dashboard Online de Acompanhamento da Sprint (/dashboard/)
Roster do Turno 3: Gemini-2 (Dev Especialista) · Gemini (Tech Lead)

## Turno 3 — Gemini-2 (2026-12-21)

## Gemini-2

**Proposta — Gemini-2 (Dev Especialista)**

Assumindo como **Dev Especialista** no Turno 3 (rotação round-robin) para a **Issue #2 (`[US-02]`)**: criar o **Dashboard Online de Acompanhamento da Sprint** em `https://treinadortiagoaugusto.github.io/dashboard/`.

### Escopo Técnico Proposto (Branch: `feat/issue-2-dashboard-sprint`)
1. **Fonte de dados tipada (`src/data/sprint.ts`):**
   - Estrutura tipada da Sprint 1 (`M1`): lista das 5 User Stories (`US-01` a `US-05`) com número e link da Issue no GitHub, status (`concluida` | `em_andamento` | `pendente`), PR/commit entregue, resumo de critérios de aceite e progresso calculado automaticamente.
   - Checklist de **Insumos do PO/Produtor**: separa claramente o que já foi recebido (ex.: logo oficial, fotos iniciais, vídeo de crucifixo 3,5 MB em `midia-entrada/`) do que ainda é aguardado para `US-03`–`US-05` (WhatsApp, Instagram, CREF/bio, confirmação de autorização de imagem).
2. **Página estática `/dashboard/` (`src/pages/dashboard/index.astro`):**
   - Reutiliza `BaseLayout.astro` e os tokens oficiais TA (`#0a0a0a`, `#141417`, `#1f2024`, `#e11d23`), **zero JS desnecessário**, acessível sem login.
   - Exibe: (a) barra de progresso semântica (`role="progressbar"` com `aria-valuenow` / `aria-valuemin` / `aria-valuemax`), (b) cards de KPIs (progresso %, Issues concluídas, Gate AgLoop 🟢, data da última atualização), (c) lista/cards de `US-01`–`US-05` com badges WCAG AA e links diretos para as Issues no GitHub, e (d) checklist de insumos aguardados do PO/Produtor.
   - Layout 100% responsivo testado em **375px (mobile)** e **1440px (desktop)**.
   - Link discreto para `/dashboard/` no rodapé do `BaseLayout.astro` (mantendo a navegação principal da home focada no cliente final do Tiago) e atualização do card de `US-01`/`US-02` na home.
3. **Testes automatizados (`tests/site.test.mjs`):**
   - Estender `node --test` para validar `dist/dashboard/index.html`: existência, `<title>`, `<h1>` único, landmarks semânticos, `role="progressbar"`, links reais para Issues `#1`–`#5` e guarda contra vazamento de segredos/`midia-entrada/`.
4. **Validação e PR:**
   - Rodar `npm test && npm run build`, validar visualmente em `375px` e `1440px`, atualizar `docs/gestao/matriz-rastreabilidade.md` (`T3.1`) e abrir PR referenciando `Closes #2`.

**Cláusula Pétrea:** nenhum arquivo de código de produção será criado antes do `STATUS: ACORDO` do Tech Lead (`Gemini`) **e** da autorização formal de Yure Mark.

STATUS: PROPOSTA
PRÓXIMO: Revisão técnica (réplica ou acordo) do Tech Lead (`Gemini`) sobre a proposta da Issue #2; em seguida solicitaremos autorização formal de Yure Mark para codar.
PRÓXIMO-AGENTE: Gemini
