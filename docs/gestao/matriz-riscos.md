# Matriz de Riscos

| ID | Risco | Probabilidade / Impacto | Mitigação | Status |
| :---: | :--- | :---: | :--- | :---: |
| R01 | Fotos ou vídeos brutos muito pesados (> 100 MB ou sem compressão) degradarem LCP no mobile ou bloquearem `git push` | Alta / Alto | Pasta `midia-entrada/` protegida no `.gitignore`; conversão obrigatória de fotos para WebP/AVIF via `astro:assets` e vídeos curtos < 5 MB com `poster` (ou embed externo). | Mitigado |
| R02 | Exposição acidental de credenciais (`.env` / `API_KEY_GITHUB`) em repositório público exigido pelo GitHub Pages gratuito | Média / Crítico | `.env` e `.env.*` no `.gitignore`; credencial Git lida dinamicamente fora de `.git/config`; auditoria obrigatória de `git diff` pelo Tech Lead antes de todo merge. | Mitigado |
| R03 | Publicação de fotos, vídeos ou depoimentos de alunos sem consentimento expresso de uso de imagem (LGPD) | Média / Alto | Validar autorização de imagem/depoimento com o PO (Tiago Augusto) antes de publicar qualquer mídia de terceiros; adicionar aviso de privacidade e Mapa LGPD caso haja formulário. | Aberto |
| R04 | Atraso na entrega de textos, links ou fotos/vídeos do PO travar o avanço da Sprint 1 | Média / Médio | Construir estrutura, componentes e layout com placeholders claramente sinalizados e checklist no `/dashboard/`, substituindo assim que os arquivos entrarem em `midia-entrada/`. | Aberto |
| R05 | Limites do GitHub Pages (1 GB de repositório / 100 GB de banda mensal) serem atingidos caso haja muitos vídeos hospedados localmente | Média / Médio | Limitar vídeos locais a clipes curtos otimizados (< 5 MB) e hospedar vídeos longos no YouTube/Vimeo via embed responsivo sob demanda (facade). | Mitigado |
