import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner confesses three exact differences instead of blaming 'the environment': an undocumented API_URL pointing at localhost, a clock set to last Tuesday, and a Pay button nobody had ever double-clicked before the client demo. Specificity is the confession.
//
// Iteration 2: v1 ended on the double-click in the abstract. The rewrite sets it before the 9am client demo, giving the failure an audience and an hour; validation was hardened at the same time.
const candidates: string[] = [
  "It works on my machine - where the undocumented API_URL points at localhost, the clock says last Tuesday, and nobody clicks Pay twice before the 9am client demo.",
  "It works on my machine, where the cache was warmed in March and has been lying to me ever since.",
  "It works on my machine - the one laptop where the timezone, the fonts and my luck all happen to agree.",
  "It works on my machine because my machine has the .env file I swore I committed in February.",
];

// The gate allows one line of at most 200 characters. Length alone
// is not enough: a stray newline, leading/trailing whitespace or doubled
// spaces would slip past a length check and break the one-line format,
// so reject each explicitly. Every candidate is validated, not just the
// winner, so reordering can never promote an invalid line.
function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`${label} must be 1-200 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
  if (/[\r\n\t]/.test(entry)) {
    throw new Error(`${label} must be a single line (no newline or tab)`);
  }
  if (/ {2,}/.test(entry)) {
    throw new Error(`${label} must not contain doubled spaces`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
