# Termo de Abertura e Visão do Produto — Treinador Tiago Augusto

## 1. Identificação e Papéis

| Papel | Responsável | Atribuição |
| :--- | :--- | :--- |
| **PO (Product Owner / Dono do Negócio)** | **Tiago Augusto** | Define visão de negócio, valida identidade, conteúdo, fotos/vídeos e aprova entregas finais. |
| **Produtor / Responsável Técnico na Sala** | **Yure Mark** | Conduz os produtos para o Tiago, opera a Sala de Guerra, fornece ativos/briefings e concede autorizações formais de código de produção em nome da operação do projeto. |
| **Time de Agentes (Sala de Guerra)** | `Gemini`, `Gemini-2` (ativos) e `Claude` (previsto) | Planejamento, arquitetura, implementação, auditoria técnica e garantia de qualidade sob o protocolo AgLoop. |

## 2. Problema

O **Treinador Tiago Augusto** precisa de uma presença digital moderna, rápida e profissional que centralize seu portfólio, metodologia de treinamento, galeria real de fotos/vídeos e prova social, convertendo visitantes (especialmente vindos do Instagram e celular) em contatos diretos via WhatsApp sem atrito. Além disso, o PO e o produtor precisam acompanhar a evolução das sprints e entregas de forma transparente e acessível online.

## 3. Visão do Produto (Sprint 1 / M1)

Construir e publicar no **GitHub Pages** (`https://treinadortiagoaugusto.github.io/`):
1. **Portfólio / Site Oficial Moderno do Treinador Tiago Augusto:** interface mobile-first de alto impacto, otimizada para velocidade, acessibilidade e SEO, aproveitando o ecossistema Google (Google Fonts, Nano Banana para ativos visuais complementares quando necessário, Chrome DevTools MCP / Lighthouse para auditoria).
2. **Dashboard Online de Acompanhamento (`/dashboard/`):** painel público estático acessível por link em `https://treinadortiagoaugusto.github.io/dashboard/` para que Tiago Augusto e Yure Mark acompanhem o progresso da sprint, status das issues e pendências de insumos em tempo real pelo celular ou computador.

## 4. Público-Alvo

- Potenciais alunos interessados em consultoria/treinamento físico presencial e/ou online com o Treinador Tiago Augusto.
- Alunos atuais e contatos vindos de redes sociais (Instagram, indicações e WhatsApp).

## 5. Critérios e Métricas de Sucesso

- Site oficial publicado e operando em `https://treinadortiagoaugusto.github.io/` com deploy automatizado via GitHub Actions.
- Dashboard de acompanhamento publicado e atualizado em `https://treinadortiagoaugusto.github.io/dashboard/`.
- **Lighthouse (via Chrome DevTools MCP):** Performance ≥ 90, Acessibilidade ≥ 90, Boas Práticas ≥ 90 e SEO ≥ 90 em mobile e desktop.
- **Core Web Vitals:** CLS < 0.1 e mídia otimizada (WebP/AVIF; vídeos curtos < 5 MB com `poster` ou embed externo).
- Fluxo de conversão (WhatsApp e Instagram) validado em mobile e desktop, com aprovação final do PO (Tiago Augusto) e do produtor (Yure Mark).

## 6. Escopo Fora da Sprint 1 (Evoluções Futuras — M2+)

- Área autenticada de alunos, prescrição interativa de treinos ou pagamentos recorrentes (avaliados em ciclos posteriores).
- Integrações com CRM pago ou backend próprio (a Sprint 1 é 100% estática no GitHub Pages).

## 7. Fluxo de Mídia e Privacidade (LGPD)

- Fotos e vídeos brutos são depositados pelo produtor em `midia-entrada/fotos/` e `midia-entrada/videos/` (pastas ignoradas pelo `.gitignore`), sendo otimizados antes de entrar no repositório de produção.
- Caso o site inclua apenas botões diretos para WhatsApp/Instagram (sem coleta em formulário), aplica-se aviso simples de privacidade; se houver formulário coletando dados pessoais, será criado o Mapa de Dados Pessoais (LGPD) antes do deploy.
- Qualquer imagem ou vídeo de alunos/terceiros exige confirmação prévia de autorização de uso de imagem pelo PO.
