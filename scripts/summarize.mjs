import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { checkSummary } from "./summary-rules.mjs";

function unchanged(project, previous) {
  return (
    previous?.summary &&
    previous.description === project.description &&
    JSON.stringify(previous.languages) === JSON.stringify(project.languages)
  );
}

export function pendingProjects(projects, previous) {
  return projects
    .filter(
      (project) =>
        !unchanged(
          project,
          previous.find((p) => p.name === project.name),
        ),
    )
    .map(({ name, description, languages }) => ({
      name,
      description,
      languages,
    }));
}

export function parseAnswer(text) {
  try {
    const json = String(text)
      .replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, "")
      .trim();
    const answer = JSON.parse(json);
    return answer && typeof answer === "object" ? answer : {};
  } catch {
    return {};
  }
}

export function applySummaries(projects, previous, answer) {
  const rejected = [];
  const result = projects.map((project) => {
    const before = previous.find((p) => p.name === project.name);
    if (unchanged(project, before)) {
      return { ...project, summary: before.summary };
    }

    const candidate = answer[project.name];
    const problems = checkSummary(candidate, project.languages);
    if (problems.length > 0) {
      rejected.push({ name: project.name, problems });
      return { ...project, summary: project.description };
    }
    return { ...project, summary: candidate.trim() };
  });
  return { projects: result, rejected };
}

async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return fallback;
  }
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const [command, previousPath, answerPath] = process.argv.slice(2);
  const projectsPath = resolve("site/data/projects.json");
  const projects = await readJson(projectsPath, []);
  const previous = await readJson(previousPath, []);

  if (command === "pending") {
    console.log(JSON.stringify(pendingProjects(projects, previous), null, 2));
  } else if (command === "apply") {
    const answer = answerPath
      ? parseAnswer(await readFile(answerPath, "utf8").catch(() => ""))
      : {};
    const result = applySummaries(projects, previous, answer);
    for (const { name, problems } of result.rejected) {
      console.log(
        `::warning::Resumo de ${name} recusado: ${problems.join("; ")}. Fica a descrição.`,
      );
    }
    await writeFile(
      projectsPath,
      `${JSON.stringify(result.projects, null, 2)}\n`,
    );
  } else {
    throw new Error(
      "Usage: node scripts/summarize.mjs pending|apply <previous.json> [answer]",
    );
  }
}
