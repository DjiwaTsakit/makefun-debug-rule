// The One-Sentence Debugging Rule.
// Deterministic: no network, no clock, no randomness.
// Writes one rule (<=200 chars) to /output/entry.txt.
//
// Why this rule: it names the exact trap the brief lists — a failure that
// returns success — and hands over a move you can use the same day: assert
// the postcondition on the very next line. No slogan, no generic "check
// your assumptions": a specific place (the next line), a specific check
// (the postcondition), and a specific reason (later code trusts results
// nobody verified). It saves hours because silent failures are the bugs
// you debug last, after everything louder has been ruled out.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "If a call can fail silently, assert its postcondition on the next line — never let later code trust a result nobody checked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
