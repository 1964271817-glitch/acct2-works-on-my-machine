import { mkdirSync, writeFileSync } from "node:fs";

// Candidates considered. The winner (first) wins because: The winner confesses three exact differences instead of blaming 'the environment': an undocumented API_URL pointing at localhost, a clock set to last Tuesday, and a Pay button nobody had ever double-clicked before the client demo. Specificity is the confession.
const candidates: string[] = [
  "It works on my machine - where the undocumented API_URL points at localhost, the clock is set to last Tuesday, and nobody has ever clicked Pay twice.",
  "It works on my machine, where the cache was warmed in March and has been lying to me ever since.",
  "It works on my machine - the one laptop where the timezone, the fonts and my luck all happen to agree.",
  "It works on my machine because my machine has the .env file I swore I committed in February.",
];

function validateEntry(entry: string, label: string): void {
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`${label} must be 1-200 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error(`${label} must not have leading or trailing whitespace`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
