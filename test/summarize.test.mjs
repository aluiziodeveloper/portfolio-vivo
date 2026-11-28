import assert from "node:assert/strict";
import { test } from "node:test";
import {
  applySummaries,
  parseAnswer,
  pendingProjects,
} from "../scripts/summarize.mjs";

const projects = [
  { name: "a", description: "Projeto A", languages: ["Shell"] },
  { name: "b", description: "Projeto B", languages: ["Go"] },
];
const previous = [
  {
    name: "a",
    description: "Projeto A",
    languages: ["Shell"],
    summary: "Resumo antigo de A.",
  },
];

test("pendingProjects asks only for new or changed projects", () => {
  assert.deepEqual(pendingProjects(projects, previous), [projects[1]]);
});

test("parseAnswer reads JSON with or without a code fence", () => {
  assert.deepEqual(parseAnswer('```json\n{"b": "Resumo"}\n```'), {
    b: "Resumo",
  });
  assert.deepEqual(parseAnswer("não é JSON"), {});
});

test("applySummaries keeps old summaries and uses valid new ones", () => {
  const { projects: result, rejected } = applySummaries(projects, previous, {
    b: "Ferramenta em Go.",
  });
  assert.deepEqual(
    result.map((p) => p.summary),
    ["Resumo antigo de A.", "Ferramenta em Go."],
  );
  assert.deepEqual(rejected, []);
});

test("without ai, the summary is the description", () => {
  const { projects: result, rejected } = applySummaries(projects, [], {});
  assert.deepEqual(
    result.map((p) => p.summary),
    ["Projeto A", "Projeto B"],
  );
  assert.equal(rejected.length, 2);
});

test("a summary that breaks a rule falls back to the description", () => {
  const { projects: result, rejected } = applySummaries(projects, previous, {
    b: "Ferramenta em Rust.",
  });
  assert.equal(result[1].summary, "Projeto B");
  assert.deepEqual(rejected, [
    { name: "b", problems: ["cita Rust, que a API não lista"] },
  ]);
});
