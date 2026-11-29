# Lia Moraes · Portfólio

[![CI](https://github.com/aluiziodeveloper/portfolio-vivo/actions/workflows/ci.yml/badge.svg)](https://github.com/aluiziodeveloper/portfolio-vivo/actions/workflows/ci.yml)
[![CodeQL](https://github.com/aluiziodeveloper/portfolio-vivo/actions/workflows/codeql.yml/badge.svg)](https://github.com/aluiziodeveloper/portfolio-vivo/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/aluiziodeveloper/portfolio-vivo/badge)](https://scorecard.dev/viewer/?uri=github.com/aluiziodeveloper/portfolio-vivo)

Portfólio pessoal de Lia Moraes, desenvolvedora front-end em formação. O site reúne uma apresentação, habilidades, projetos e formas de contato em uma página HTML simples.

Este projeto também documenta a evolução do aprendizado em programação e Git: cada mudança é registrada no histórico do repositório.

## Sobre

- Comecei a programar em 2026, após cinco anos no atendimento ao cliente.
- Gosto de transformar tarefas repetitivas em pequenas ferramentas.
- Aprendo em público, versiono o trabalho com Git e reviso o conteúdo produzido com inteligência artificial.

## Tecnologias

- HTML
- CSS
- Git e GitHub
- Terminal Linux

Tecnologias em estudo:

- JavaScript
- Python
- Docker

## Projetos em destaque

### Portfólio Vivo

Este site, versionado com Git desde o primeiro commit e guardado no GitHub. Desde a versão 2.0.0, ele se atualiza sozinho com os meus projetos.

### Laboratório de Git

Missões para praticar Git sem medo.

Repositório: https://github.com/aluiziodeveloper/laboratorio-git

### Organizador de tarefas

Uma lista de tarefas no terminal, atualmente em andamento e sem repositório público.

## Como o portfólio se atualiza

- Toda segunda, um workflow coleta os meus repositórios públicos com o tópico `portfolio-vivo` e abre um pull request com a lista nova.
- A IA propõe um resumo para cada projeto novo ou mudado. Regras conferem o tamanho e as linguagens, e sem resumo fica a descrição.
- Nada entra no site sem a minha aprovação no pull request.
- O README do meu perfil copia a lista de projetos toda segunda.

## Estrutura do projeto

```text
.
├── docs/
│   └── glossario.md
├── site/
│   ├── css/
│   │   └── style.css
│   └── index.html
├── .gitignore
└── README.md
```

- `site/index.html`: estrutura e conteúdo do portfólio.
- `site/css/style.css`: estilos, incluindo suporte ao tema claro e ao tema escuro conforme a preferência do sistema.
- `docs/glossario.md`: termos estudados sobre Git, desde os primeiros commits até branches, merge, rebase e tags.
- `.gitignore`: exclusões de segredos, configurações locais, arquivos do sistema e dependências instaladas.

## No ar

O site está publicado no GitHub Pages: https://aluiziodeveloper.github.io/portfolio-vivo/

Cada push na `main` publica a versão nova, pelo job `deploy` do workflow `.github/workflows/ci.yml`, depois do lint, dos testes e do Lighthouse.

## Visualização local

A lista de projetos vem de `site/data/projects.json`, e o navegador não carrega esse arquivo quando a página é aberta direto do disco. Sirva a pasta `site` com um servidor local:

```bash
python3 -m http.server --directory site
```

E abra `http://localhost:8000` no navegador.

## Mensagem de commit sugerida (opcional)

O hook `.githooks/prepare-commit-msg` sugere a mensagem de commit com um modelo que roda na sua máquina, pelo [Ollama](https://ollama.com). O diff não sai do computador.

1. Instale o Ollama e baixe o modelo: `ollama pull qwen3:1.7b`.
2. Ligue o hook neste clone: `git config core.hooksPath .githooks`.

Num `git commit` sem `-m`, o editor abre com a sugestão na primeira linha. Revise antes de salvar: o modelo só vê o começo do diff. Sem o Ollama no ar, o commit segue sem sugestão. Para desligar o hook: `git config --unset core.hooksPath`.

## Histórico

O repositório mantém o histórico de commits no GitHub. Consulte o [histórico de commits](https://github.com/aluiziodeveloper/portfolio-vivo/commits/main) para acompanhar as mudanças realizadas no portfólio.

## Contato

- E-mail: lia.moraes@example.com
- Código deste portfólio: https://github.com/aluiziodeveloper/portfolio-vivo
