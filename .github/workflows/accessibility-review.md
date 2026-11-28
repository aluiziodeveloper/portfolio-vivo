---
on:
  workflow_dispatch:

permissions:
  contents: read
  issues: read
  copilot-requests: none

max-ai-credits: 100

safe-outputs:
  create-issue:
    title-prefix: "[acessibilidade] "
    labels: [accessibility]
    max: 1
---

# Revisão de acessibilidade

Leia `site/index.html`, `site/css/style.css` e `site/js/projects.js`.

Procure até três problemas de acessibilidade que uma pessoa com leitor de tela, ou que usa só o teclado, encontraria nesta página.

Abra uma issue em português com um item por problema: o arquivo e a linha, por que ele atrapalha e uma correção sugerida, sem escrever o código inteiro.

Se não encontrar nenhum problema, não abra a issue.
