const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const { runInNewContext } = require("node:vm");
const {
  filterProjects,
  getLanguages,
  renderLanguageFilters,
  renderProjects,
  splitFeatured,
} = require("../site/js/projects.js");

const projects = [
  { name: "Projeto Shell", description: "", language: "Shell" },
  { name: "Projeto HTML", description: "", language: "HTML" },
  { name: "Projeto TypeScript", description: "", language: "TypeScript" },
  { name: "Projeto sem linguagem", description: "", language: "" },
];

test("getLanguages returns unique non-empty languages alphabetically", () => {
  assert.deepEqual(getLanguages(projects), ["HTML", "Shell", "TypeScript"]);
});

test("filterProjects returns all projects or only the selected language", () => {
  assert.deepEqual(filterProjects(projects, ""), projects);
  assert.deepEqual(filterProjects(projects, "Shell"), [projects[0]]);
  assert.deepEqual(filterProjects(projects, "inexistente"), []);
});

test("splitFeatured separates the first featured project and preserves the remaining order", () => {
  const featured = { ...projects[1], featured: true };
  const anotherFeatured = { ...projects[2], featured: true };

  assert.deepEqual(
    splitFeatured([projects[0], featured, anotherFeatured, projects[3]]),
    {
      featured,
      remaining: [projects[0], anotherFeatured, projects[3]],
    },
  );
});

test("splitFeatured leaves all projects in the list when none is featured", () => {
  assert.deepEqual(splitFeatured(projects), {
    featured: undefined,
    remaining: projects,
  });
  assert.deepEqual(splitFeatured([]), { featured: undefined, remaining: [] });
});

test("splitFeatured separates projects after filtering by language", () => {
  const featured = { ...projects[1], featured: true };
  const data = [projects[0], featured, projects[2]];

  assert.deepEqual(splitFeatured(filterProjects(data, "HTML")), {
    featured,
    remaining: [],
  });
  assert.deepEqual(splitFeatured(filterProjects(data, "Shell")), {
    featured: undefined,
    remaining: [projects[0]],
  });
});

test("renderLanguageFilters includes Todas and one button per language", () => {
  assert.equal(
    renderLanguageFilters(projects),
    `<button type="button" data-language="" aria-pressed="true">Todas</button>
<button type="button" data-language="HTML" aria-pressed="false">HTML</button>
<button type="button" data-language="Shell" aria-pressed="false">Shell</button>
<button type="button" data-language="TypeScript" aria-pressed="false">TypeScript</button>`,
  );
});

test("renderProjects displays a message when there are no projects", () => {
  assert.equal(renderProjects([]), "<li>Nenhum projeto para mostrar.</li>");
});

test("renderProjects shows the summary, or the description without one", () => {
  const html = renderProjects([
    { name: "a", description: "Descrição A", summary: "Resumo A" },
    { name: "b", description: "Descrição B" },
  ]);
  assert.match(html, /<p>Resumo A<\/p>/);
  assert.match(html, /<p>Descrição B<\/p>/);
});

test("the project list displays a message when loading fails", async () => {
  const projectsList = { innerHTML: "" };
  const script = readFileSync(
    join(__dirname, "../site/js/projects.js"),
    "utf8",
  );

  runInNewContext(script, {
    document: { getElementById: () => projectsList },
    fetch: () => Promise.reject(new Error("Falha de rede")),
    console: { error() {} },
  });
  await new Promise(setImmediate);

  assert.equal(
    projectsList.innerHTML,
    "<li>Não foi possível carregar os projetos.</li>",
  );
});

test("renderProjects links projects with a URL and leaves others unlinked", () => {
  const linkedProjects = [
    {
      name: "Projeto com link",
      description: "Descrição do projeto com link.",
      url: "https://example.com/projeto",
    },
    {
      name: "Projeto sem link",
      description: "Descrição do projeto sem link.",
    },
  ];

  assert.equal(
    renderProjects(linkedProjects),
    `<li>
  <h3><a href="https://example.com/projeto">Projeto com link</a></h3>
  <p>Descrição do projeto com link.</p>
</li>
<li>
  <h3>Projeto sem link</h3>
  <p>Descrição do projeto sem link.</p>
</li>`,
  );
});

test("renderProjects escapes HTML in the project data", () => {
  const unsafeProjects = [
    {
      name: "Tags <b> & aspas",
      description: "Um <script> no texto.",
      url: 'https://example.com/?a="1"',
    },
  ];

  assert.equal(
    renderProjects(unsafeProjects),
    `<li>
  <h3><a href="https://example.com/?a=&quot;1&quot;">Tags &lt;b&gt; &amp; aspas</a></h3>
  <p>Um &lt;script&gt; no texto.</p>
</li>`,
  );
});

test("the featured project follows the language filter without duplicating the list", async () => {
  const featured = { innerHTML: "" };
  const list = { innerHTML: "" };
  const buttons = [
    { dataset: { language: "" }, setAttribute() {} },
    { dataset: { language: "HTML" }, setAttribute() {} },
    { dataset: { language: "Shell" }, setAttribute() {} },
  ];
  const filters = {
    innerHTML: "",
    addEventListener(_type, listener) {
      this.click = (button) => listener({ target: { closest: () => button } });
    },
    querySelectorAll: () => buttons,
  };
  const elements = {
    "filtros-linguagem": filters,
    "projeto-destaque": featured,
    "lista-projetos": list,
  };
  const script = readFileSync(
    join(__dirname, "../site/js/projects.js"),
    "utf8",
  );
  const data = [
    { name: "Outro", description: "Outro projeto", language: "Shell" },
    {
      name: "Destaque <HTML>",
      description: "Descrição & detalhes",
      url: "https://example.com/projeto",
      language: "HTML",
      featured: true,
    },
  ];

  runInNewContext(script, {
    document: { getElementById: (id) => elements[id] },
    fetch: () =>
      Promise.resolve({ ok: true, json: () => Promise.resolve(data) }),
    console,
  });
  await new Promise(setImmediate);

  assert.match(featured.innerHTML, /Em destaque/);
  assert.match(
    featured.innerHTML,
    /<a href="https:\/\/example.com\/projeto">Destaque &lt;HTML&gt;<\/a>/,
  );
  assert.match(featured.innerHTML, /Descrição &amp; detalhes/);
  assert.match(list.innerHTML, /Outro/);
  assert.doesNotMatch(list.innerHTML, /Destaque/);

  filters.click(buttons[2]);
  assert.equal(featured.innerHTML, "");
  assert.match(list.innerHTML, /Outro/);

  filters.click(buttons[1]);
  assert.match(featured.innerHTML, /Em destaque/);
  assert.equal(list.innerHTML, "");

  filters.click(buttons[0]);
  assert.match(featured.innerHTML, /Em destaque/);
  assert.match(list.innerHTML, /Outro/);
});
