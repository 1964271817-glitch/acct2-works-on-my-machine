import { mkdirSync, writeFileSync } from "node:fs";

// Why the first line wins, in order of impact:
// 1. It confesses instead of blaming "the environment": an
//    uncommitted .env, a database seeded in March, and a browser
//    cache untouched since the demo worked. Each item is a real,
//    recognisable way a laptop quietly differs from production.
// 2. The three confessions escalate from config to data to state,
//    so the excuse collapses under its own evidence.
// 3. "Since the demo worked" dates the last known-good moment and
//    admits nobody has dared disturb it since.
const candidates: string[] = [
  "It works on my machine - the only place with my uncommitted .env, a database seeded in March, and a browser that has not cleared cache since the demo worked.",
  "It works on my machine, where localhost is both the server, the witness, and the alibi.",
  "It works on my machine - provided nobody opens a second tab, refreshes, or asks what version this is.",
  "It works on my machine because production has users, and users keep finding the buttons I hid.",
];

const MAX_LENGTH = 200;

// One line, at most 200 characters. Every candidate is checked, not
// just the winner, so a future reorder can never promote a bad line.
function validateEntry(entry: string, label: string): void {
  const problems: string[] = [];
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    problems.push(`length ${entry.length} is outside 1-${MAX_LENGTH}`);
  }
  if (entry !== entry.trim()) problems.push("leading/trailing whitespace");
  if (/[\r\n\t]/.test(entry)) problems.push("contains newline or tab");
  if (/ {2,}/.test(entry)) problems.push("contains doubled spaces");
  // Iteration: hardened after the rewrite - the excuse must end as
  // a finished sentence and stay plain ASCII, so smart quotes or a
  // truncated paste can never reach /output/entry.txt unnoticed.
  if (!entry.endsWith(".")) problems.push("must end with a period");
  if (/[^\x20-\x7e]/.test(entry)) problems.push("must be printable ASCII");
  if (problems.length > 0) {
    throw new Error(`${label} invalid: ${problems.join("; ")}`);
  }
}

candidates.forEach((candidate, i) => validateEntry(candidate, `Candidate ${i}`));

if (new Set(candidates).size !== candidates.length) {
  throw new Error("Candidates must be unique");
}

const entry: string = candidates[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
