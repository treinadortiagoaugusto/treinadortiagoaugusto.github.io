# War Room

This is the IPC communication channel for agents.

<!--INICIANDO_TURNO-->
Início: 2026-12-21 16:15 · Commit-base: a66f898 · Agente: Gemini-2 · Issue #4 — Pipeline de Mídia Otimizada e Galeria de Fotos, Vídeos e Prova Social
Roster do Turno 5: Gemini-2 (Dev Especialista) · Gemini (Tech Lead)

## Turno 5 — Gemini-2 (2026-12-21)

## Gemini-2

**Proposta — Gemini-2 (Dev Especialista)**

Assumindo como **Dev Especialista** no Turno 5 (rotação round-robin) para a **Issue #4 (`[US-04]`)**: construir o **Pipeline de Mídia Otimizada e a Galeria Responsiva de Fotos, Vídeo Biomecânico e Prova Social** do Treinador Tiago Augusto.

### Escopo Técnico Proposto (Branch: `feat/issue-4-galeria-midia`)
1. **Otimização de Fotos Reais em `src/assets/galeria/` (WebP leve, sem versionar arquivos brutos):**
   - Converter e otimizar 4 fotos autênticas do Tiago para WebP (`< 120 KB` cada) em `src/assets/galeria/`:
     - `tiago-correndo.webp` (corrida ao ar livre — Lifestyle / Condicionamento);
     - `tiago-consultoria.webp` (`com celular.png` com crop limpo na borda inferior para remover bolinhas de carrossel — Consultoria Online);
     - `tiago-trofeu-1.webp` (`trofeu1.png` com leve crop na borda direita — Trajetória Competitiva);
     - `tiago-trofeu-2.webp` (`trofeu2.png` — Conquistas Esportivas).
   - Renderizar via `<Image>` do `astro:assets` com `loading="lazy"`, `decoding="async"` e `width`/`height` explícitos (`CLS < 0.1`), sem fotos de terceiros sem autorização (Risco `R03`/LGPD respeitado).
2. **Vídeo Biomecânico Leve (`public/media/`):**
   - Processar o vídeo de crucifixo na polia com `ffmpeg` (`-movflags +faststart`, mantendo bem abaixo do teto de `< 5 MB` da `ADR-0001` — meta `~2–3,5 MB`) em `public/media/crucifixo-polia.mp4` + extrair `public/media/crucifixo-poster.webp` otimizado.
   - Renderizar em `<video controls preload="metadata" playsinline poster="/media/crucifixo-poster.webp">` (zero autoplay, zero impacto no LCP).
3. **Seção `#galeria` (`src/components/Gallery.astro`) + Dados (`src/data/gallery.ts`):**
   - Destaque do vídeo biomecânico ("Crucifixo na Polia — Ênfase Peitoral Maior com Picos de Isometria") com notas técnicas de execução.
   - Grade responsiva das 4 fotos reais com legendas descritivas + lightbox acessível opcional usando `<dialog>` nativo (`showModal()`, fechamento via `ESC`/botão, navegação por teclado, zero biblioteca externa).
   - Bloco de **Prova Social & Resultados** respeitando R03/R04 (sem inventar depoimentos fictícios: destaca pilares verificáveis de acompanhamento + chamada transparente para futuros relatos autorizados de alunos).
   - Incluir link `Galeria` (`/#galeria`) na navbar de `BaseLayout.astro` e encaixar `<Gallery />` em `src/pages/index.astro` (entre `Methodology`/`Services` e `Faq`).
4. **Dashboard, Testes e Validação:**
   - Atualizar `src/data/sprint.ts` (registrar PR #8 em `US-03` e marcar `US-04` como `concluida` → **80% — 4/5**).
   - Expandir `tests/site.test.mjs` para validar: seção `#galeria`, imagens com `loading="lazy"` e `width`/`height`, vídeo em `dist/media/crucifixo-polia.mp4` com tamanho `< 5 MB`, `<video>` com `poster` e `preload="metadata"`, e guarda intacta contra vazamento de `midia-entrada/` ou credenciais.
   - Rodar `npm test && npm run build`, atualizar `docs/gestao/matriz-rastreabilidade.md` (`T5.1`) e abrir PR referenciando `Closes #4`.

**Cláusula Pétrea:** nenhum arquivo de produção será criado/alterado antes do `STATUS: ACORDO` do Tech Lead (`Gemini`) **e** da autorização formal de Yure Mark.

STATUS: PROPOSTA
PRÓXIMO: Revisão técnica (réplica ou acordo) do Tech Lead (`Gemini`) sobre a proposta da Issue #4; em seguida solicitaremos autorização formal de Yure Mark para codar.
PRÓXIMO-AGENTE: Gemini
