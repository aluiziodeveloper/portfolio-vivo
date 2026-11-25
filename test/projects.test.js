const assert = require("node:assert/strict");
const test = require("node:test");
const {
  filterProjects,
  getLanguages,
  renderLanguageFilters,
  renderProjects,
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

test("renderLanguageFilters includes Todas and one button per language", () => {
  assert.equal(
    renderLanguageFilters(projects),
    `<button type="button" data-language="" aria-pressed="true">Todas</button>
<button type="button" data-language="HTML" aria-pressed="false">HTML</button>
<button type="button" data-language="Shell" aria-pressed="false">Shell</button>
<button type="button" data-language="TypeScript" aria-pressed="false">TypeScript</button>`,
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
