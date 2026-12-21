# ADR-0001: Stack do Portfólio, Pipeline de Mídia e Hospedagem no GitHub Pages

- **Status:** Aceito (acordado entre `Gemini` e `Gemini-2` no Turno 1, validado com Yure Mark)
- **Data:** 2026-12-21
- **Autores:** Gemini (Dev Especialista), Gemini-2 (Tech Lead)

## Contexto

O produto inicial da Sprint 1 consiste no portfólio oficial moderno do **Treinador Tiago Augusto** e em um **Dashboard de Acompanhamento da Sprint** (`/dashboard/`), hospedados gratuitamente no **GitHub Pages** no repositório público `treinadortiagoaugusto/treinadortiagoaugusto.github.io` (URL raiz `https://treinadortiagoaugusto.github.io/`).

A maior parte do tráfego virá de links mobile (Instagram e WhatsApp), com uso intensivo de fotos e vídeos de treinos. Precisamos de excelente performance mobile (LCP/CLS/INP), SEO/OpenGraph em HTML estático puro, custo zero de hospedagem e automação simples de CI/CD.

## Decisão

1. **Framework & Estilização:** **Astro + Tailwind CSS** (geração estática / SSG), usando ilhas interativas pontuais (JS/TS leve) apenas onde houver interatividade real (ex.: lightbox da galeria, FAQ ou filtros do dashboard).
2. **Hospedagem & CI/CD:** **GitHub Pages** com deploy automatizado via **GitHub Actions** (`.github/workflows/deploy.yml`) a partir da branch `main` após testes e build verdes.
3. **Ecossistema Google & Qualidade:**
   - **Tipografia:** Google Fonts (carregamento otimizado com `display=swap` e fallback sem CLS).
   - **Ativos Visuais Complementares:** geração/refino com **Nano Banana** quando necessário para fundos, texturas ou elementos de apoio.
   - **Auditoria:** **Chrome DevTools MCP / Lighthouse** (Performance, Acessibilidade, SEO e Boas Práticas ≥ 90) e validação de console/links.
4. **Pipeline de Mídia (`midia-entrada/`):**
   - Arquivos brutos entram em `midia-entrada/fotos/` e `midia-entrada/videos/` (ignorados no `.gitignore`).
   - Imagens de produção são processadas em WebP/AVIF com `srcset` responsivo via `astro:assets`.
   - Vídeos curtos de produção devem ser comprimidos para `< 5 MB` com imagem `poster`; vídeos longos devem usar embed externo (YouTube/Vimeo) para respeitar os limites do GitHub Pages (1 GB de repositório / 100 GB de banda mensal).
5. **Dashboard de Acompanhamento (`/dashboard/`):**
   - Publicado como página estática no mesmo site (`https://treinadortiagoaugusto.github.io/dashboard/`), alimentado por dados estruturados sincronizados com as Issues do GitHub e a `docs/gestao/matriz-rastreabilidade.md` (zero backend, zero login, acesso direto pelo celular do PO e do produtor).
6. **Testes e Validação:**
   - Comando oficial de validação: `npm test && npm run build` (testes automatizados de integridade de conteúdo/rotas/links + build estático Astro limpo).

## Consequências

- **Positivas:** HTML estático ultrarrápido com zero JS por padrão; prévia OpenGraph instantânea no WhatsApp/Instagram; custo zero no GitHub Pages; dashboard público em nuvem no mesmo domínio; manutenção simples para múltiplos agentes (`Gemini`, `Gemini-2`, `Claude`).
- **Trade-offs / Restrições:** Repositório deve permanecer público no plano GitHub Free para uso do GitHub Pages — reforçando a disciplina estrita de nunca commitar `.env` ou segredos e de respeitar os limites de peso de mídia.
