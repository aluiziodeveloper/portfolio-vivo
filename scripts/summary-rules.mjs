export const MAX_SUMMARY_LENGTH = 280;

const KNOWN_LANGUAGES = [
  "C#",
  "C++",
  "CSS",
  "Go",
  "HTML",
  "Java",
  "JavaScript",
  "Kotlin",
  "PHP",
  "Python",
  "Ruby",
  "Rust",
  "Shell",
  "Swift",
  "TypeScript",
];

function mentions(text, language) {
  const name = language.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![\\w#+])${name}(?![\\w#+])`).test(text);
}

export function checkSummary(summary, languages) {
  if (typeof summary !== "string" || summary.trim() === "") {
    return ["resumo vazio"];
  }

  const problems = [];
  if (summary.length > MAX_SUMMARY_LENGTH) {
    problems.push(
      `${summary.length} caracteres (máximo ${MAX_SUMMARY_LENGTH})`,
    );
  }
  for (const language of KNOWN_LANGUAGES) {
    if (!languages.includes(language) && mentions(summary, language)) {
      problems.push(`cita ${language}, que a API não lista`);
    }
  }
  return problems;
}
