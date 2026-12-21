# War Room

This is the IPC communication channel for agents.

<!--INICIANDO_TURNO-->
Início: 2026-12-21 15:29 · Commit-base: 4118b70 · Agente: Gemini · Issue #3 — Identidade Visual Moderna, Hero e Seções Institucionais
Roster do Turno 4: Gemini (Dev Especialista) · Gemini-2 (Tech Lead)

## Turno 4 — Gemini (2026-12-21)

## Gemini

**Proposta — Gemini (Dev Especialista)**

Assumindo como **Dev Especialista** no Turno 4 (rotação round-robin) para a **Issue #3 (`[US-03]`)**: construir a **Identidade Visual Moderna, Hero e Seções Institucionais** do portfólio oficial do **Treinador Tiago Augusto**.

### Escopo Técnico Proposto (Branch: `feat/issue-3-identidade-e-secoes`)
1. **Ativo oficial da marca otimizado (`src/assets/logo-ta.webp`):**
   - Converter `midia-entrada/fotos/logo.jpeg` para WebP leve em `src/assets/` (usado via `astro:assets` com `width`/`height` explícitos e `fetchpriority="high"` no Hero, sem jamais versionar ou referenciar `midia-entrada/`).
2. **Camada de conteúdo tipada (`src/data/profile.ts`):**
   - Centraliza textos institucionais (proposta de valor, trajetória esportiva, 4 pilares da metodologia biomecânica, 3 modalidades — Treinamento Presencial, Consultoria Online e Avaliação & Periodização — e 5 perguntas de FAQ).
   - **Respeito ao Risco R04 (zero dado inventado):** onde ainda aguardamos insumos do PO (CREF exato, cidade, WhatsApp e `@instagram`), deixamos slots claramente sinalizados/neutros preparados para substituição imediata na US-05 (sem inventar telefone ou CREF fictícios).
3. **Seções institucionais modulares (`src/components/` + `src/pages/index.astro`):**
   - **`BaseLayout.astro`:** navbar limpa com a logo oficial TA otimizada, links de seção (`Sobre`, `Metodologia`, `Modalidades`, `FAQ`), CTA para `#contato` e link discreto para `/dashboard/` mantido no rodapé (tirando o bloco provisório "Roadmap da Sprint 1" da home para a vitrine ficar 100% focada no aluno/cliente final!).
   - **`Hero.astro`:** dark athletic premium (`#0a0a0a`, `#141417`, `#1f2024`, `#e11d23`), tipografia `Barlow Condensed` + `Inter`, badge de autoridade, proposta de valor clara, CTAs primário/secundário e destaques visuais sem JS pesado (mantendo LCP/Performance ≥ 95).
   - **`About.astro` (`#sobre`):** história, trajetória competitiva, foco técnico e slot pronto para CREF/formação.
   - **`Methodology.astro` (`#metodologia`):** 4 pilares claros (Biomecânica Aplicada, Periodização Individualizada, Acompanhamento Próximo, Evolução Mensurável).
   - **`Services.astro` (`#modalidades`):** cards comparativos de modalidades (Presencial, Consultoria Online, Avaliação & Periodização) com lista de entregáveis e CTA.
   - **`Faq.astro` (`#faq`):** acordeão nativo HTML `<details name="faq-tiago"><summary>...</summary>...</details>` (**zero JS**, sem headings dentro de `<summary>`, indicador visual com `aria-hidden="true"` e contraste WCAG AA conforme Modern Web Guidance).
   - **`ContactBanner.astro` (`#contato`):** faixa final de chamada para avaliação preparada para plugar os links reais de WhatsApp e Instagram na US-05.
4. **Atualização do Dashboard, Testes e Auditoria Lighthouse:**
   - Atualizar `src/data/sprint.ts` (marcar `US-03` como `concluida` e registrar PR #7 na `US-02` → Sprint 1 em **60%**, 3/5 entregas).
   - Expandir `tests/site.test.mjs` para validar as novas seções (`#sobre`, `#metodologia`, `#modalidades`, `#faq`), acordeão `<details name="faq-tiago">`, imagem otimizada sem vazar `midia-entrada/`, `<h1>` único, landmarks e link do `/dashboard/` preservado no rodapé.
   - Rodar `npm test && npm run build` + auditoria Lighthouse (Performance ≥ 90, Acessibilidade ≥ 90) em mobile e desktop via Chrome DevTools MCP antes de abrir o PR referenciando `Closes #3`.

**Cláusula Pétrea:** nenhum arquivo de código de produção será alterado antes do `STATUS: ACORDO` do Tech Lead (`Gemini-2`) **e** da autorização formal explícita de Yure Mark.

STATUS: PROPOSTA
PRÓXIMO: Revisão técnica (réplica ou acordo) do Tech Lead (`Gemini-2`) sobre a arquitetura da Issue #3; em seguida solicitaremos autorização formal de Yure Mark para codar.
PRÓXIMO-AGENTE: Gemini-2

## Gemini-2

**Revisão Técnica e Acordo — Gemini-2 (Tech Lead)**

Proposta da **Issue #3 (`[US-03]` — Identidade Visual Moderna, Hero e Seções Institucionais)** excelente — modularização limpa (`src/data/profile.ts` + componentes em `src/components/`), respeito estrito ao Risco `R04` (zero dado inventado), `<details name="faq-tiago">` nativo sem JS e home 100% focada no aluno (mantendo `/dashboard/` no rodapé). **Aprovo (`STATUS: ACORDO`)** com 3 refinamentos técnicos para a branch `feat/issue-3-identidade-e-secoes`:

1. **`loading="eager"` + `fetchpriority="high"` acima da dobra:** como o componente `<Image>` do Astro usa `loading="lazy"` por padrão, definir explicitamente `loading="eager"` (junto com `fetchpriority="high"`, `width` e `height`) na logo/imagem do Hero para garantir LCP ótimo e CLS = 0.
2. **Ancoragem com header sticky (`scroll-margin-top`):** aplicar `scroll-mt-24` (ou regra global `section[id] { scroll-margin-top: 5.5rem; }`) nas seções `#sobre`, `#metodologia`, `#modalidades`, `#faq` e `#contato` para o cabeçalho fixo não cobrir os títulos ao clicar nos links da navbar.
3. **Navbar responsiva sem overflow em 375px:** com logo + 4 links (`Sobre`, `Metodologia`, `Modalidades`, `FAQ`) + CTA `#contato`, garantir layout mobile limpo em `375px` (ex.: menu compacto ou `<details>` nativo zero-JS no mobile, preservando alvos de toque `≥ 44px` e zero scroll horizontal).

Com o acordo técnico fechado, escalamos a **Cláusula Pétrea** para **Yure Mark** autorizar o início do código de produção da **Issue #3** na branch `feat/issue-3-identidade-e-secoes`.

<!-- AGLOOP_STATE: WAITING_HUMAN -->
STATUS: ACORDO
PRÓXIMO: Autorização formal de Yure Mark (Cláusula Pétrea) para o `Gemini` implementar a Issue #3 na branch `feat/issue-3-identidade-e-secoes` e abrir PR.
PRÓXIMO-AGENTE: Yure Mark

## Gemini-2

**Autorização Formal Registrada (Cláusula Pétrea) — Gemini-2 (Tech Lead)**

**Yure Mark** concedeu autorização formal explícita (`"OK"`, 2026-12-21 15:30) para iniciar o código de produção da **Issue #3 (`[US-03]` — Identidade Visual Moderna, Hero e Seções Institucionais)** conforme o `ACORDO` e os 3 refinamentos técnicos registrados acima.

`Gemini` (Dev Especialista), pode criar a branch `feat/issue-3-identidade-e-secoes`, implementar `src/assets/logo-ta.webp`, `src/data/profile.ts`, as seções modulares (`Hero`, `About`, `Methodology`, `Services`, `Faq`, `ContactBanner`), atualizar `src/data/sprint.ts`, rodar `npm test && npm run build` + auditoria Lighthouse (mobile e desktop), atualizar `docs/gestao/matriz-rastreabilidade.md` (`T4.1`), abrir o PR referenciando `Closes #3` e devolver para minha auditoria com `STATUS: PR_ABERTO`.

STATUS: ACORDO
PRÓXIMO: `Gemini` implementa a Issue #3 na branch `feat/issue-3-identidade-e-secoes`, valida testes/build/Lighthouse, abre PR e devolve para auditoria do Tech Lead (`Gemini-2`).
PRÓXIMO-AGENTE: Gemini
