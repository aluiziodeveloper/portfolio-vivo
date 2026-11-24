const assert = require("node:assert/strict");
const test = require("node:test");
const { renderProjects } = require("../site/js/projects.js");

test("renderProjects links projects with a URL and leaves others unlinked", () => {
  const projects = [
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
    renderProjects(projects),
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
  const projects = [
    {
      name: "Tags <b> & aspas",
      description: "Um <script> no texto.",
      url: 'https://example.com/?a="1"',
    },
  ];

  assert.equal(
    renderProjects(projects),
    `<li>
  <h3><a href="https://example.com/?a=&quot;1&quot;">Tags &lt;b&gt; &amp; aspas</a></h3>
  <p>Um &lt;script&gt; no texto.</p>
</li>`,
  );
});
