function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderProjects(projects) {
  return projects
    .map((project) => {
      const name = escapeHtml(project.name);
      const heading = project.url
        ? `<a href="${escapeHtml(project.url)}">${name}</a>`
        : name;

      return `<li>
  <h3>${heading}</h3>
  <p>${escapeHtml(project.description)}</p>
</li>`;
    })
    .join("\n");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { renderProjects };
}

if (typeof document !== "undefined") {
  const projectsList = document.getElementById("lista-projetos");

  fetch("data/projects.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Falha ao carregar projetos: ${response.status}`);
      }

      return response.json();
    })
    .then((projects) => {
      projectsList.innerHTML = renderProjects(projects);
    })
    .catch((error) => {
      console.error("Não foi possível carregar a lista de projetos.", error);
    });
}
