import assert from "node:assert/strict";
import { test } from "node:test";
import { checkSummary } from "../scripts/summary-rules.mjs";

test("checkSummary accepts a short summary with the listed languages", () => {
  assert.deepEqual(
    checkSummary("Site em JavaScript e HTML.", ["JavaScript", "HTML"]),
    [],
  );
});

test("checkSummary rejects an empty or too long summary", () => {
  assert.deepEqual(checkSummary("", []), ["resumo vazio"]);
  assert.deepEqual(checkSummary(undefined, []), ["resumo vazio"]);
  assert.deepEqual(checkSummary("a".repeat(281), []), [
    "281 caracteres (máximo 280)",
  ]);
});

test("checkSummary rejects a language the API does not list", () => {
  assert.deepEqual(checkSummary("Feito em Python e Java.", ["JavaScript"]), [
    "cita Java, que a API não lista",
    "cita Python, que a API não lista",
  ]);
  assert.deepEqual(checkSummary("Scripts em JavaScript.", ["JavaScript"]), []);
});
