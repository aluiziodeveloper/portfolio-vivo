function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLanguages(projects) {
  return [
    ...new Set(projects.map((project) => project.language).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));
}

function filterProjects(projects, language) {
  return language
    ? projects.filter((project) => project.language === language)
    : projects;
}

function splitFeatured(projects) {
  const featuredIndex = projects.findIndex((project) => project.featured);
  return {
    featured: projects[featuredIndex],
    remaining: projects.filter((_, index) => index !== featuredIndex),
  };
}

function renderLanguageFilters(projects) {
  return [
    `<button type="button" data-language="" aria-pressed="true">Todas</button>`,
    ...getLanguages(projects).map(
      (language) =>
        `<button type="button" data-language="${escapeHtml(language)}" aria-pressed="false">${escapeHtml(language)}</button>`,
    ),
  ].join("\n");
}

function renderProjectContent(project) {
  const name = escapeHtml(project.name);
  const heading = project.url
    ? `<a href="${escapeHtml(project.url)}">${name}</a>`
    : name;

  return `<h3>${heading}</h3>
  <p>${escapeHtml(project.summary || project.description)}</p>`;
}

function renderProjects(projects) {
  if (projects.length === 0) {
    return "<li>Nenhum projeto para mostrar.</li>";
  }

  return projects
    .map(
      (project) => `<li>
  ${renderProjectContent(project)}
</li>`,
    )
    .join("\n");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    filterProjects,
    getLanguages,
    renderLanguageFilters,
    renderProjects,
    splitFeatured,
  };
}

if (typeof document !== "undefined") {
  const languageFilters = document.getElementById("filtros-linguagem");
  const featuredProject = document.getElementById("projeto-destaque");
  const projectsList = document.getElementById("lista-projetos");

  fetch("data/projects.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Falha ao carregar projetos: ${response.status}`);
      }

      return response.json();
    })
    .then((projects) => {
      function updateProjects(language) {
        const { featured, remaining } = splitFeatured(
          filterProjects(projects, language),
        );
        featuredProject.innerHTML = featured
          ? `<p>Em destaque</p>\n${renderProjectContent(featured)}`
          : "";
        projectsList.innerHTML =
          featured && remaining.length === 0 ? "" : renderProjects(remaining);
      }

      languageFilters.innerHTML = renderLanguageFilters(projects);
      updateProjects("");
      languageFilters.addEventListener("click", (event) => {
        const selectedButton = event.target.closest("button[data-language]");
        if (!selectedButton) {
          return;
        }

        for (const button of languageFilters.querySelectorAll("button")) {
          button.setAttribute(
            "aria-pressed",
            String(button === selectedButton),
          );
        }

        updateProjects(selectedButton.dataset.language);
      });
    })
    .catch((error) => {
      projectsList.innerHTML =
        "<li>Não foi possível carregar os projetos.</li>";
      console.error("Não foi possível carregar a lista de projetos.", error);
    });
}
