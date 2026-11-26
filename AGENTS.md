# AGENTS.md

Instruções para os agentes de código (Copilot, Codex, Claude Code e outros) que trabalham neste repositório.

## O projeto

O Portfólio Vivo da Lia Moraes: um site estático, em HTML e CSS, sem build e sem dependências. Ele é publicado no GitHub Pages pelo job `deploy` do workflow `.github/workflows/ci.yml`, a cada push na `main`, depois do lint, dos testes e do Lighthouse.

## Estrutura

- `site/`: o site publicado (`index.html` e `css/style.css`). É a única pasta que vai ao ar.
- `docs/glossario.md`: o glossário do curso. Não é publicado.
- `.devcontainer/`: o ambiente de desenvolvimento (Dev Container), o mesmo para pessoas e agentes.
- `.github/`: os modelos de issue e de pull request, o `CODEOWNERS` e os workflows.
- `CHANGELOG.md`: as mudanças de cada versão, no formato do Keep a Changelog.

## Como conferir uma mudança

- Sirva a pasta `site` com `python3 -m http.server --directory site` e abra `http://localhost:8000` no navegador: aberto pelo arquivo, o `fetch` do JSON falha. Confira os temas claro e escuro.
- Use só caminhos relativos no HTML, como `css/style.css`: o site fica em `/portfolio-vivo/`.
- Rode `npm run format` e `npm run lint` no Dev Container: o lint tem de passar sem avisos.
- Rode `npm test`: os testes ficam em `test`, com o `node:test`.
- Para atualizar os projetos pelo GitHub, rode `node scripts/collect-projects.mjs <login>`.

## Convenções

- O conteúdo do site, do glossário e da documentação é em português do Brasil.
- Branches, commits e títulos de pull request são em inglês, no padrão Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`).
- Uma branch por mudança, a partir da `main`. A `main` só aceita pull request.
- Uma mudança pequena por vez: não misture assuntos.

## Limites

- Não faça commit, push nem merge: proponha a mudança e deixe a revisão para a pessoa.
- Não crie nem mova tags.
- Não acrescente dependências, frameworks nem etapas de build sem pedir.
- Não grave segredos, tokens nem dados pessoais nos arquivos.
