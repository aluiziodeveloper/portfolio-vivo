# Glossário

Os termos do projeto, na ordem em que aparecem no curso. Cada módulo acrescenta os seus.

## Primeiros commits

| Termo | O que é |
|---|---|
| Repositório | A pasta do projeto mais a pasta `.git`, onde o Git guarda todo o histórico. |
| Diretório de trabalho | Os arquivos como estão no disco agora, com as mudanças que ainda não foram para o stage. |
| Stage (área de preparação) | O rascunho do próximo commit. O `git add` coloca uma mudança nele. |
| Commit | Uma foto do projeto inteiro, com autor, data, mensagem e um ponteiro para o commit anterior. |
| Hash | O identificador de um commit (por exemplo, `a93cef6`), calculado a partir do conteúdo. Mudou o conteúdo, mudou o hash. |
| HEAD | O ponteiro para o commit em que você está agora. |
| `main` | O nome da branch principal deste repositório. |
| Trecho (hunk) | Um pedaço de mudança dentro de um arquivo. O `git add -p` pergunta, trecho por trecho, o que vai para o stage. |
| Conventional Commits | O padrão das mensagens: `tipo: resumo` em inglês, como `feat: add the about section`. O tipo diz a natureza da mudança (`feat`, `fix`, `docs`, `style`, `chore`...). |
| `.gitignore` | A lista do que o Git não deve rastrear: segredos, arquivos do sistema e dependências instaladas. |
| Rastreado | Arquivo que o Git já conhece (está em algum commit ou no stage). Um arquivo novo é "não rastreado" até o primeiro `git add`. |
