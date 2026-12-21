# Backlog de Produto

## Épico E1 — Portfólio Moderno do Treinador Tiago Augusto + Dashboard de Acompanhamento (Sprint 1)

- **Objetivo:** Publicar a v1 do portfólio moderno do Treinador Tiago Augusto em `https://treinadortiagoaugusto.github.io/` junto com o dashboard online de acompanhamento em `/dashboard/`.
- **Marco:** M1 (Sprint 1)
- **Status:** ✅ Concluído (100% — Issues #1–#5 entregues via PRs #6–#10 e publicadas no GitHub Pages)

---

### US-01 — Setup Astro + Tailwind, CI e Deploy Automático no GitHub Pages
- **Issue:** [#1](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/1)
- **História:** **Como** produtor técnico (Yure Mark), **quero** uma base Astro + Tailwind CSS com pipeline de CI e deploy automático para `https://treinadortiagoaugusto.github.io/`, **para** publicar cada entrega da Sprint 1 com segurança, testes verdes e zero deploy manual.
- **Critérios de Aceite:**
  1. `npm test` e `npm run build` passam localmente e no GitHub Actions sem erros.
  2. Site publicado e acessível em `https://treinadortiagoaugusto.github.io/`.
  3. Nenhum segredo ou arquivo de `.env`/`midia-entrada/` incluído no build ou no commit.

### US-02 — Dashboard Online de Acompanhamento da Sprint (`/dashboard/`)
- **Issue:** [#2](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/2)
- **História:** **Como** PO (Tiago Augusto) e produtor (Yure Mark), **quero** um dashboard online acessível por link em `https://treinadortiagoaugusto.github.io/dashboard/`, **para** acompanhar o progresso da sprint, status das issues, marcos e entregas em tempo real pelo celular ou computador.
- **Critérios de Aceite:**
  1. Página acessível em `https://treinadortiagoaugusto.github.io/dashboard/` sem exigir login.
  2. Exibe barra de progresso da Sprint 1, status individual de US-01 a US-05 com links diretos para as Issues do GitHub e checklist de insumos aguardados do PO.
  3. Layout 100% responsivo em viewport mobile (375px) e desktop (1440px).

### US-03 — Identidade Visual Moderna, Hero e Seções Institucionais
- **Issue:** [#3](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/3)
- **História:** **Como** visitante interessado em treinamento físico, **quero** visualizar um portfólio moderno, rápido e claro sobre o Treinador Tiago Augusto, sua metodologia e modalidades, **para** entender seu trabalho e decidir iniciar contato.
- **Critérios de Aceite:**
  1. Todas as seções institucionais (Hero, Sobre/CREF, Metodologia, Serviços/Modalidades, FAQ) renderizam com hierarquia semântica e contrastes WCAG AA.
  2. Lighthouse Performance ≥ 90 e Acessibilidade ≥ 90 em mobile e desktop (auditado via Chrome DevTools MCP).
  3. Aprovação visual do produtor (Yure Mark) e do PO (Tiago Augusto).

### US-04 — Pipeline de Mídia Otimizada e Galeria de Fotos, Vídeos e Prova Social
- **Issue:** [#4](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/4)
- **História:** **Como** potencial aluno, **quero** ver fotos reais de treinos, vídeos curtos e depoimentos/resultados de alunos sem lentidão no celular, **para** confiar na experiência prática do Treinador Tiago Augusto.
- **Critérios de Aceite:**
  1. Nenhuma imagem ou vídeo bruto não otimizado commitado no repositório; nenhum vídeo estático > 5 MB no bundle (vídeos longos via embed YouTube/Vimeo).
  2. Lazy loading aplicado fora da dobra sem causar Layout Shift (CLS < 0.1).
  3. Galeria navegável por toque (mobile) e teclado (desktop), com autorização de imagem de terceiros confirmada pelo PO.

### US-05 — Conversão (WhatsApp e Instagram), SEO/OpenGraph e Conformidade LGPD
- **Issue:** [#5](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/5)
- **História:** **Como** visitante pronto para agendar uma conversa, **quero** clicar direto no WhatsApp ou Instagram do Tiago a partir de qualquer ponto da página e ver prévia rica ao compartilhar o link, **para** entrar em contato sem atrito.
- **Critérios de Aceite:**
  1. Links de WhatsApp (`wa.me` com mensagem pré-preenchida) e Instagram validados em mobile e desktop.
  2. Lighthouse SEO ≥ 90, `robots.txt`, `sitemap.xml`, JSON-LD e prévia OpenGraph validados.
  3. Zero erros no console do navegador e conformidade LGPD verificada.
