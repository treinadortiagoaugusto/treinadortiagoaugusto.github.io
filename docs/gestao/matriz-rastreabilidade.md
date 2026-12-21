# Matriz de Rastreabilidade

Artefato único de rastreabilidade do projeto, registrando entregas, issues, turnos, PRs e arquivos tocados.

## Como manter esta matriz

- **Quem atualiza:** o Dev Especialista do turno, a cada abertura e fechamento de tarefa (`T<turno>.<n>` ou turno de tarefa única).
- **Coluna "Arquivos tocados":** é a base para o Tech Lead conferir independência entre tarefas do mesmo turno.
- **Linhas novas:** uma por entrega relevante (issue fechada, PR mergeado ou documentação entregue por Autoridade Delegada).

## Template para nova linha

```markdown
| `<Épico>` | [#<issue>](https://github.com/usuario/repo/issues/<issue>) | Turno `<N>`<br>`T<N>.<n>` | PR #<n> / Commits diretos | `<arquivo1>`, `<arquivo2>` | `pytest` `<x>/<x>` | ✅ Concluído / 🔄 Em andamento / ⏸️ Adiado |
```

## Histórico de Entregas

| Épico | Issue | Turno / Tarefa | PR | Arquivos tocados | Testes | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Governança / Onboarding | [#1](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/1)–[#5](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/5) | Turno `1`<br>`T1.1` | Commits diretos (governança) | `.gitignore`, `.claude/skills/vigilia/SKILL.md`, `docs/gestao/termo-abertura.md`, `docs/gestao/backlog-produto.md`, `docs/gestao/matriz-riscos.md`, `docs/gestao/roadmap.md`, `docs/gestao/roster-agentes.md`, `docs/gestao/matriz-rastreabilidade.md`, `docs/arquitetura/decisoes/ADR-0001-stack-e-hospedagem.md` | `agloop check` 🟢 | ✅ Concluído |
| Épico E1 (US-01) | [#1](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/1) | Turno `2`<br>`T2.1` | [PR #6](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/pull/6) (`03d0aa2`) | `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `public/favicon.svg`, `public/robots.txt`, `tests/site.test.mjs`, `.github/workflows/deploy.yml` | `node --test` `3/3` + `astro build` + CI 🟢 | ✅ Concluído |
| Épico E1 (US-02) | [#2](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/2) | Turno `3`<br>`T3.1` | [PR #7](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/pull/7) (`4399262`) | `src/data/sprint.ts`, `src/pages/dashboard/index.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/styles/global.css`, `tests/site.test.mjs` | `node --test` `6/6` + `astro build` + CI 🟢 | ✅ Concluído |
| Épico E1 (US-03) | [#3](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/3) | Turno `4`<br>`T4.1` | [PR #8](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/pull/8) (`a66f898`) | `src/assets/logo-ta.webp`, `src/data/profile.ts`, `src/data/sprint.ts`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/components/Hero.astro`, `src/components/About.astro`, `src/components/Methodology.astro`, `src/components/Services.astro`, `src/components/Faq.astro`, `src/components/ContactBanner.astro`, `tests/site.test.mjs` | `node --test` `9/9` + `astro build` + CI 🟢 | ✅ Concluído |
| Épico E1 (US-04) | [#4](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/4) | Turno `5`<br>`T5.1` | [PR #9](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/pull/9) (`ade765f`) | `src/assets/galeria/*.webp`, `public/media/crucifixo-polia.mp4`, `public/media/crucifixo-poster.webp`, `src/data/gallery.ts`, `src/components/Gallery.astro`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/data/sprint.ts`, `tests/site.test.mjs` | `node --test` `11/11` + `astro build` + CI 🟢 | ✅ Concluído |
| Épico E1 (US-05) | [#5](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/5) | Turno `6`<br>`T6.1` | [PR #10](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/pull/10) (`5285b4c`) | `public/og-image.jpg`, `public/sitemap.xml`, `public/robots.txt`, `src/data/profile.ts`, `src/data/sprint.ts`, `src/components/WhatsAppFloat.astro`, `src/components/Hero.astro`, `src/components/Services.astro`, `src/components/ContactBanner.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/dashboard/index.astro`, `src/pages/privacidade/index.astro`, `tests/site.test.mjs` | `node --test` `14/14` + `astro build` + CI 🟢 | ✅ Concluído |
