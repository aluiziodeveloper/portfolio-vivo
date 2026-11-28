import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export function toProjects(repos) {
  return repos
    .filter((repo) => !repo.fork && repo.topics?.includes("portfolio-vivo"))
    .map(({ name, description, html_url, language, topics }) => ({
      name,
      description: description ?? "",
      url: html_url,
      language: language ?? "",
      featured: topics.includes("destaque"),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function apiHeaders(token) {
  const headers = { Accept: "application/vnd.github+json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: apiHeaders(process.env.GITHUB_TOKEN),
  });
  if (!response.ok) {
    throw new Error(
      `GitHub API request failed: ${response.status} ${response.statusText}`,
    );
  }

  return response.json();
}

async function collectProjects(login) {
  const user = encodeURIComponent(login);
  const projects = toProjects(
    await getJson(`https://api.github.com/users/${user}/repos?per_page=100`),
  );
  for (const project of projects) {
    const languages = await getJson(
      `https://api.github.com/repos/${user}/${encodeURIComponent(project.name)}/languages`,
    );
    project.languages = Object.keys(languages);
  }

  const outputPath = resolve("site/data/projects.json");
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(projects, null, 2)}\n`);
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const login = process.argv[2];
  if (!login) {
    throw new Error("Usage: node scripts/collect-projects.mjs <login>");
  }

  await collectProjects(login);
}
