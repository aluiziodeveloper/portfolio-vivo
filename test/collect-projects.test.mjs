import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { apiHeaders, toProjects } from "../scripts/collect-projects.mjs";

const repos = JSON.parse(
  readFileSync(new URL("./fixtures/repos.json", import.meta.url), "utf8"),
);

test("toProjects filters forks and repositories without the topic and sorts by name", () => {
  assert.deepEqual(
    toProjects([
      ...repos.map((repo) =>
        repo.name === "portfolio-vivo"
          ? { ...repo, topics: [...repo.topics, "destaque"] }
          : repo,
      ),
      {
        description: "Fork with the topic",
        fork: true,
        html_url: "https://github.com/aluiziodeveloper/forked-repo",
        name: "forked-repo",
        topics: ["portfolio-vivo"],
      },
    ]),
    [
      {
        name: "laboratorio-git",
        description:
          "Laboratório de missões do curso Git e GitHub na Era da IA: cenários de Git com verificador automático",
        url: "https://github.com/aluiziodeveloper/laboratorio-git",
        language: "Shell",
        featured: false,
      },
      {
        name: "portfolio-vivo",
        description:
          "Portfólio Vivo: solução de referência do curso Git e GitHub na Era da IA, uma tag por aula",
        url: "https://github.com/aluiziodeveloper/portfolio-vivo",
        language: "HTML",
        featured: true,
      },
    ],
  );
});

test("toProjects uses an empty description when the repository has none", () => {
  assert.deepEqual(
    toProjects([
      {
        description: null,
        fork: false,
        html_url: "https://example.com/sem-descricao",
        name: "sem-descricao",
        topics: ["portfolio-vivo"],
      },
    ]),
    [
      {
        name: "sem-descricao",
        description: "",
        url: "https://example.com/sem-descricao",
        language: "",
        featured: false,
      },
    ],
  );
});

test("apiHeaders sends the token only when there is one", () => {
  assert.deepEqual(apiHeaders(undefined), {
    Accept: "application/vnd.github+json",
  });
  assert.deepEqual(apiHeaders("abc"), {
    Accept: "application/vnd.github+json",
    Authorization: "Bearer abc",
  });
});
