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

## Desfazer sem medo

| Termo | O que é |
|---|---|
| Objeto | O que o Git guarda em `.git/objects`: blobs, trees, commits e tags anotadas. Cada objeto é identificado pelo hash do próprio conteúdo. |
| Blob | O objeto com o conteúdo de um arquivo, sem o nome dele. |
| Tree | O objeto que representa uma pasta: a lista de nomes, cada um apontando para um blob ou para outra tree. |
| `git restore` | Descarta as mudanças de um arquivo no diretório de trabalho, voltando à versão do stage. |
| `git restore --staged` | Tira um arquivo do stage. O arquivo no disco continua como está. |
| `git commit --amend` | Troca o último commit por um novo, com o stage atual e, se quiser, outra mensagem. O hash muda. |
| `git reset --soft` | Move a branch para outro commit e mantém o stage e o diretório de trabalho. |
| `git reset --mixed` | O padrão do `git reset`: move a branch e volta o stage, mas mantém o diretório de trabalho. |
| `git reset --hard` | Move a branch e volta o stage e o diretório de trabalho. Apaga as mudanças que não estavam em nenhum commit. |
| Reescrever a história | Trocar commits que já existem (com `--amend` ou `reset`). Os hashes mudam, por isso não se faz no que já foi publicado. |
| `git revert` | Cria um commit novo que desfaz as mudanças de outro commit, sem reescrever a história. |
| Reflog | O registro local de por onde o HEAD andou. É nele que se acha um commit "perdido" depois de um `reset --hard`. |
| Stash | Uma pilha onde o Git guarda as mudanças ainda sem commit e limpa o diretório de trabalho. O `git stash pop` traz as mudanças de volta. |
| Checkpoint | Um ponto seguro antes de deixar um agente de IA mexer no projeto: o `git status` limpo ou um commit. Se o resultado não servir, você volta para ele. |

## Branches, merge e conflitos

| Termo | O que é |
|---|---|
| Branch | Um nome que aponta para um commit. Criar uma branch não copia arquivos: o Git só grava um ponteiro novo. |
| `git switch -c` | Cria uma branch e passa para ela. Sem o `-c`, o `git switch` só troca de branch, e os arquivos do disco mudam junto. |
| HEAD destacado | O HEAD apontando direto para um commit, e não para uma branch. Um commit feito assim não fica em nenhuma branch. |
| Fast-forward | O merge em que a branch de destino não andou: o Git só move o ponteiro para a frente, sem commit novo. |
| Merge de três vias | O merge em que as duas branches andaram: o Git compara cada lado com a base comum e grava um commit de merge, com dois pais. |
| Conflito | Quando as duas branches mudaram o mesmo trecho de um arquivo e o Git não sabe qual versão fica. O merge para e espera você decidir. |
| Marcadores de conflito | As linhas `<<<<<<<`, `=======` e `>>>>>>>` que o Git escreve no arquivo em conflito. Apague todas antes do `git add`. |
| `ours` e `theirs` | No merge, `ours` é a branch em que você está, e `theirs` é a que chega. No rebase, os papéis se invertem. |
| `git merge --abort` | Desiste de um merge parado e volta para o commit de antes. |
| Rebase | Reaplica os commits de uma branch sobre a ponta de outra, para a história ficar em linha reta. Cria commits novos, com hashes novos. |
| Rebase interativo | O `git rebase -i`: abre a lista de commits no editor para juntar (`fixup`), renomear (`reword`) ou reordenar, antes de publicar. |
| Cherry-pick | Traz para a branch atual a mudança de um commit escolhido, num commit novo. |
| Tag leve | Só um nome para um commit, como as tags `aula-` do curso. |
| Tag anotada | Um objeto do Git com quem marcou, quando e uma mensagem. É a tag das versões, como a `v0.1.0`. |
