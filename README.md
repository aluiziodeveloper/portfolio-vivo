# Lia Moraes · Portfólio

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

Este site, versionado com Git desde o primeiro commit e guardado no GitHub.

### Laboratório de Git

Missões para praticar Git sem medo.

Repositório: https://github.com/aluiziodeveloper/laboratorio-git

### Organizador de tarefas

Uma lista de tarefas no terminal, atualmente em andamento e sem repositório público.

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

Cada push na `main` publica a versão nova, pelo workflow `.github/workflows/pages.yml`.

## Visualização local

A lista de projetos vem de `site/data/projects.json`, e o navegador não carrega esse arquivo quando a página é aberta direto do disco. Sirva a pasta `site` com um servidor local:

```bash
python3 -m http.server --directory site
```

E abra `http://localhost:8000` no navegador.

## Histórico

O repositório mantém o histórico de commits no GitHub. Consulte o [histórico de commits](https://github.com/aluiziodeveloper/portfolio-vivo/commits/main) para acompanhar as mudanças realizadas no portfólio.

## Contato

- E-mail: lia.moraes@example.com
- Código deste portfólio: https://github.com/aluiziodeveloper/portfolio-vivo
