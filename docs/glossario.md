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

## O repositório na nuvem

| Termo | O que é |
|---|---|
| Remoto | Um repositório em outro lugar, como o GitHub, com que o seu troca commits. O `git remote -v` mostra o endereço. |
| `origin` | O nome padrão do remoto principal. O `git clone` cria esse nome sozinho; com o `git remote add`, você escolhe. |
| GitHub | Um serviço que guarda repositórios Git na nuvem e acrescenta o que o Git não tem, como a página do projeto. O Git funciona sem ele. |
| Chave SSH | Um par de arquivos: a chave privada fica na sua máquina, e a pública vai para a conta no GitHub. Prova quem você é sem senha. |
| `ssh-agent` | O programa que guarda a chave destravada durante a sessão, para você digitar a senha da chave uma vez só. |
| GitHub CLI (`gh`) | O GitHub no terminal: login, chaves, repositórios e a API, sem abrir o navegador. |
| Commit assinado | Um commit com a assinatura da sua chave. O GitHub confere com a chave de assinatura da conta e mostra o selo Verified. |
| E-mail noreply | O endereço que o GitHub dá a cada conta. É verificado e não expõe o seu e-mail nos commits públicos. |
| `git push` | Envia os commits da branch para o remoto. As tags vão à parte, com o `--tags` ou pelo nome. |
| Upstream | A branch remota ligada à sua, como a `origin/main` da `main`. O `git push -u` liga; o `git clone` já liga sozinho. |
| `origin/main` | A última notícia que a sua máquina tem da `main` do remoto. Só muda com o `fetch`, o `pull` ou o `push`. |
| `git clone` | Baixa o repositório inteiro, com o histórico e as tags, já ligado ao `origin`. |
| `git fetch` | Busca os commits novos do remoto e move só as branches `origin/`. A sua branch e os seus arquivos não mudam. |
| `git pull` | Faz o fetch e o merge da branch remota na sua. |
| README | O arquivo que o GitHub mostra na página do repositório: a vitrine do projeto. |

## Colaboração no GitHub

| Termo | O que é |
|---|---|
| GitHub Flow | O fluxo do módulo: uma branch por mudança, um pull request, a revisão e o merge na `main`. |
| Issue | Uma tarefa ou um defeito registrado no repositório, com o que falta e o critério de aceite. |
| Label | Uma etiqueta na issue ou no pull request, como `bug` ou `documentation`, para filtrar e organizar. |
| GitHub Projects | Um quadro com as issues em colunas, como "Todo", "In Progress" e "Done". |
| Pull request | O pedido para juntar uma branch em outra, com o diff, a conversa e a revisão num lugar só. |
| `Closes #` | Escrito no pull request, fecha a issue com esse número quando o pull request entra na `main`. |
| Squash | Junta os commits do pull request num commit só na `main`, com o número do pull request na mensagem. |
| Ruleset | As regras de uma branch no GitHub, como a `main` só aceitar mudanças por pull request. |
| Code review | A revisão de um pull request: comentar, sugerir uma mudança, aprovar ou pedir mudanças. |
| CODEOWNERS | O arquivo que diz quem é dono de cada parte do repositório e é chamado para revisar. |
| CONTRIBUTING | O arquivo que explica como contribuir com o projeto. |
| Fork | Uma cópia de um repositório de outra pessoa na sua conta, de onde sai o seu pull request. |
| Remoto `upstream` | No clone de um fork, o repositório original; o `origin` é o seu fork. |
| Check | Uma verificação que roda no pull request, como o Validar do Mural dos Alunos, e passa ou falha. |
| Copilot CLI | O Copilot no terminal. Revisa um diff, mas quem confere e decide é você. |

## O portfólio no ar

| Termo | O que é |
|---|---|
| GitHub Pages | O serviço do GitHub que publica um site estático a partir de um repositório, em `https://<login>.github.io/<repositório>/`. |
| Site estático | Um site feito só de arquivos prontos, como HTML, CSS e imagens, sem um servidor que monta a página a cada visita. |
| Fonte do Pages | De onde o Pages publica: uma branch, na raiz ou na pasta `/docs`, ou um workflow do GitHub Actions, como o deste portfólio. |
| Workflow | Um arquivo YAML em `.github/workflows` que diz o que o GitHub Actions roda e quando. |
| `workflow_dispatch` | O gatilho que deixa rodar um workflow quando você pedir, na aba Actions ou com o `gh workflow run`. |
| Artefato | Um pacote de arquivos que um workflow guarda. No Pages, é a pasta `site` empacotada. |
| README de perfil | O README do repositório com o nome da sua conta. O GitHub mostra ele no topo do seu perfil. |
| Versionamento semântico (SemVer) | A versão no formato `MAIOR.MENOR.CORREÇÃO`: a maior quebra a compatibilidade, a menor traz algo novo e compatível, e a correção conserta sem quebrar. |
| Pré-lançamento | Uma versão antes da final, com um sufixo depois do hífen, como `1.0.0-rc.1`. |
| CHANGELOG | O arquivo que conta, para pessoas, o que mudou em cada versão, da mais nova para a mais antiga. |
| Release | Uma tag com uma página no GitHub: o título, as notas e os arquivos da versão. |
| Notas geradas | As notas que o GitHub monta para uma release, com os pull requests juntados desde a versão anterior. |
| `git describe` | Mostra a tag mais próxima da `HEAD` e quantos commits a `HEAD` tem depois dela. |

## A IA no fluxo de trabalho

| Termo | O que é |
|---|---|
| Agente de código | Uma IA que recebe um objetivo, planeja, usa ferramentas para ler, editar e rodar comandos, confere o resultado e ajusta o caminho. |
| Janela de contexto | Tudo o que o modelo vê num pedido: instruções, mensagem, histórico, arquivos e saídas. Tem tamanho máximo; perto dele, o começo vira resumo. |
| Injeção de prompt | Instruções escondidas num arquivo, numa saída ou numa página, que tentam desviar o agente. |
| `AGENTS.md` | Um formato aberto de instruções para agentes de código, na raiz do repositório. |
| `.github/copilot-instructions.md` | As instruções do repositório para o Copilot: o que ele deve saber sempre sobre este projeto. |
| Dev Container | O ambiente de desenvolvimento descrito em `.devcontainer/devcontainer.json`: o mesmo para você, para o Codespaces e para o agente. |
| Codespaces | O Dev Container rodando na nuvem do GitHub, aberto no navegador ou no VS Code. |
| Modo Agent | O agente dentro do VS Code: edita arquivos e roda comandos, com a sua confirmação. |
| Lint | A verificação que aponta problemas no código sem rodá-lo. Aqui, o Biome, com `npm run lint`. |
| Fixture | Um dado de teste guardado num arquivo. Aqui, uma resposta real da API do GitHub. |
| `copilot -p` | O Copilot CLI sem conversa: um pedido só, com as permissões dadas por `--allow-tool` e `--deny-tool`. |
| Hook | Um script que o Git roda num momento do fluxo, como o `prepare-commit-msg`, antes de abrir a mensagem do commit. Liga com `git config core.hooksPath .githooks`. |
| Modelo local | Um modelo de linguagem que roda na sua máquina, como pelo Ollama: o código não sai do computador. |
| Worktree | Mais uma pasta ligada ao mesmo repositório, com a sua branch. O `git worktree add` cria, e o `git worktree remove` apaga. |
| `git bisect` | A busca do commit que quebrou: divide o histórico ao meio entre um commit bom e um ruim, até achar o primeiro ruim. |
| Proteção de push | A trava do GitHub que bloqueia um push com um segredo que ela reconhece. |
| Pacote alucinado | Um nome de pacote que o modelo inventa. Antes de instalar, confira no registro, com o `npm view`. |
| Licença | O texto que diz o que outras pessoas podem fazer com um código. Sem ela, todos os direitos ficam com o autor. |

## Integração contínua

| Termo | O que é |
|---|---|
| Integração contínua (CI) | Enviar código com frequência e, a cada envio, construir e testar numa máquina limpa. |
| Evento | O que dispara um workflow: um `push`, um `pull_request`, o `workflow_dispatch`, entre outros. É a chave `on`. |
| Job | Uma lista de steps que roda num mesmo runner. Os jobs rodam em paralelo, a menos que um espere o outro. |
| Runner | A máquina que roda o job. A do GitHub é nova a cada execução. |
| Step | Um passo do job: um comando, com `run`, ou uma action, com `uses`. |
| Action | Um passo pronto e reutilizável, vindo de um repositório, como o `actions/checkout`. |
| Fixar pelo hash | Usar a action pelo hash completo do commit, que não pode ser movido como uma tag. |
| `needs` | A chave que faz um job esperar outros. Se um deles falha, o job que espera é pulado. |
| `setup-node` | A action que instala o Node no runner, na versão pedida, e guarda o cache do npm. |
| Check obrigatório | Um check que o ruleset exige verde antes do merge. É pedido pelo nome do job. |
| Lighthouse CI | O Lighthouse rodando no CI: mede a acessibilidade e o desempenho do site e falha abaixo dos limiares. |
| Cache | Arquivos guardados entre as execuções, por uma chave. Aqui, os downloads do npm, pela chave do `package-lock.json`. |
| Matrix | O mesmo job rodando em várias combinações, como duas versões do Node, com um check para cada uma. |
| `GITHUB_TOKEN` | O token que o workflow recebe em cada job e que expira no fim dele. A chave `permissions` diz o que ele pode fazer. |
| Secret | Um valor guardado criptografado no repositório, como uma senha. O workflow lê com `${{ secrets.NOME }}`, e o log esconde. |
| Variável | Um valor que não é segredo, como um endereço ou uma opção. O workflow lê com `${{ vars.NOME }}`. |
| `if` no job | A condição que decide se o job roda, como `github.ref == 'refs/heads/main'`, para o deploy só na `main`. |
| Composite action | Uma action feita de steps, num arquivo `action.yml`, com entradas lidas pelo contexto `inputs`. |
| Workflow reutilizável | Um workflow inteiro, com os próprios jobs, chamado por outro workflow. |
| `.nvmrc` | O arquivo com a versão do Node do projeto, lido pelo nvm na máquina e pelo `setup-node` no CI. |

## Segurança e releases

| Termo | O que é |
|---|---|
| Cadeia de suprimentos | Tudo de que o projeto depende para existir: os pacotes do npm, as actions dos workflows e as ferramentas que montam e publicam o site. |
| Dependência direta | Um pacote que o projeto pede no `package.json`. As indiretas vêm junto, pedidas pelas diretas, e ficam no `package-lock.json`. |
| Dependabot | O robô do GitHub que avisa das falhas conhecidas nas dependências e abre pull requests com as versões novas. |
| Atualização de segurança | O pull request que o Dependabot abre sozinho quando uma dependência tem uma falha conhecida com correção. |
| `dependabot.yml` | A configuração das atualizações de versão: quais ecossistemas, em quais pastas, com que frequência e com que prefixo. |
| Secret scanning | A busca de segredos, como tokens e chaves, no que já está no repositório. |
| Push protection | A trava que recusa um push com um segredo que o GitHub reconhece, antes de ele entrar no repositório. |
| Code scanning | A varredura do código em busca de falhas. Os resultados viram alertas na aba Security e nos pull requests. |
| CodeQL | O motor de análise do GitHub: segue o caminho dos dados no código, com consultas para cada tipo de falha. |
| Cross-site scripting (XSS) | Uma falha em que um valor de fora, como um parâmetro da URL, vira código na página de outra pessoa. |
| Copilot Autofix | A sugestão de correção que o Copilot escreve para um alerta do code scanning. Quando vem, você revisa como qualquer código. |
| release-please | A ferramenta que lê os commits no padrão Conventional Commits e mantém o pull request da próxima versão, com o changelog. |
| Pull request da release | O pull request aberto pelo release-please. Ao ser juntado, cria a tag e a release. |
| Manifesto | O `.release-please-manifest.json`, com a versão atual do projeto. |
| OpenSSF Scorecard | A ferramenta que confere as práticas de segurança de um repositório e dá uma nota de 0 a 10, com o motivo de cada verificação. |
| Badge | Uma pequena imagem no README que mostra um estado, como o do CI ou a nota do Scorecard. |

## Agentes no GitHub

| Termo | O que é |
|---|---|
| Copilot cloud agent | O agente do Copilot que trabalha no GitHub, num ambiente próprio, e entrega o resultado num pull request. Só nos planos pagos. |
| Delegar | Entregar uma tarefa inteira ao agente e revisar o resultado depois, em vez de acompanhar cada passo. |
| Especificação | O corpo da issue escrito para quem vai fazer a tarefa, pessoa ou agente: o que falta, o critério de aceite, os arquivos, o que fica de fora e como conferir. |
| Fora do escopo | A parte da issue que diz o que a tarefa não deve mudar. |
| Atribuir ao Copilot | Pôr o Copilot como responsável pela issue, com `gh issue edit` e `--add-assignee "@copilot"`. Ele recebe o título, a descrição e os comentários daquele momento. |
| Sessão | Um período de trabalho do agente, aberto pela atribuição ou por um comentário com `@copilot`. Cada sessão consome créditos de IA. |
| Branch `copilot/` | A branch que o agente cria para a tarefa. É a única em que ele consegue enviar commits. |
| `[WIP]` | Abreviação de *work in progress*, trabalho em andamento. Fica no título do pull request do agente enquanto a sessão trabalha. |
| `Initial plan` | O primeiro commit do agente, sem mudança de arquivo, que abre o pull request. Some no squash. |
| `Co-authored-by` | A linha da mensagem que registra um coautor do commit. Nos commits do agente, quem pediu é o autor, e o agente, o coautor. |
| Approve and run workflows | O botão que libera os workflows do pull request do agente. Até alguém com escrita aprovar, eles ficam parados. |
| `@copilot` no pull request | O comentário que pede um ajuste ao agente. Ele reage com 👀 e trabalha na mesma branch. |
| Rascunho | Um pull request que ainda não pode ser juntado. O `gh pr ready` marca como pronto, e no do agente só uma pessoa faz isso. |
| Créditos de IA | A medida de uso do Copilot: um crédito vale um centavo de dólar, e o Pro traz 1.500 por mês. |

## IA nos workflows

| Termo | O que é |
|---|---|
| `actions/ai-inference` | Uma action que manda um prompt ao Copilot CLI, dentro do runner, e devolve a resposta numa saída do passo. |
| `copilot-requests: write` | A permissão que deixa um job fazer pedidos ao Copilot com o `GITHUB_TOKEN`, sem token pessoal. |
| Agentic Workflows | Workflows escritos em Markdown, com um agente que usa ferramentas, compilados pelo `gh aw` num arquivo `.lock.yml`. |
| Safe outputs | As escritas de um workflow agêntico, feitas em jobs separados, depois do agente, que só lê. |
| Prompt de sistema | As instruções fixas do pedido: o papel da IA, o formato da resposta e o aviso de que o texto recebido é dado. |
| `COPILOT_GITHUB_TOKEN` | A variável de ambiente que entrega o token ao Copilot CLI. Sem ela, o CLI falha sem autenticação. |
| `workflow_call` | O evento que deixa um workflow ser chamado por outro, como o resumo chamado depois da release. |
| Triagem | Classificar cada issue nova, com labels, para ela chegar a quem cuida. |
| Prompt injection | Um texto de fora com instruções para a IA, às vezes escondidas, para ela fazer o que não devia. |
| Script injection | Um texto de fora que entra direto num comando, por uma expressão `${{ }}`, e vira código no runner. |
| Mínimo de permissão | Cada job só com o que precisa: o que lê texto de fora não escreve, e o que escreve confere antes. |
| `schedule` | O evento que roda um workflow num horário, com a sintaxe do cron, a partir da branch padrão. |
| `timezone` | O fuso do agendamento. Sem ele, o cron conta em UTC. |

## O projeto final

| Termo | O que é |
|---|---|
| Commit pela API | O commit criado pela API de conteúdo com o `GITHUB_TOKEN`: o GitHub assina, e ele passa na regra de commits assinados. |
| Pull request do robô | O aberto com o `GITHUB_TOKEN`: ele não dispara workflows, e os checks só rodam depois de fechar e reabrir. |
| Resumo com regras | O texto da IA conferido por código antes de entrar: tamanho máximo e só as linguagens que a API lista. Sem resumo válido, fica a descrição. |
| Marcadores | Dois comentários do HTML que delimitam, num arquivo, o trecho que um workflow pode reescrever. |
| `Release-As` | O rodapé de commit que diz ao release-please qual versão abrir, em vez da que ele calcularia. |
| Versão major | O primeiro número da versão. Muda quando o projeto muda de forma que quem usa precisa saber, como na 2.0.0 do portfólio. |
