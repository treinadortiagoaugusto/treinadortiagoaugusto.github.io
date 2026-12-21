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
| Governança / Onboarding | [#1](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/1)–[#5](https://github.com/treinadortiagoaugusto/treinadortiagoaugusto.github.io/issues/5) | Turno `1`<br>`T1.1` | Commits diretos (governança) | `.gitignore`, `.claude/skills/vigilia/SKILL.md`, `docs/gestao/termo-abertura.md`, `docs/gestao/backlog-produto.md`, `docs/gestao/matriz-riscos.md`, `docs/gestao/roadmap.md`, `docs/gestao/roster-agentes.md`, `docs/gestao/matriz-rastreabilidade.md`, `docs/arquitetura/decisoes/ADR-0001-stack-e-hospedagem.md` | `agloop check` 🟢 | 🔄 Em revisão (Tech Lead) |
