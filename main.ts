// quantum-one-liner-sprint — make.fun entry for
// "Quantum One-Liner Sprint"
// (u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
//
// v1 — the submitted line. Drafted per playbook v3.7 one-liner rules:
// three candidates, three different mechanisms, plus the meta
// title-as-entry; blind pairwise on the judge brief (criteria in
// order: wit first, then originality, then how true the voice
// sounds, then how cleanly the line lands in one go).
//
//   (a) AI first-person + insider words + emotional payoff:
//       "Every time my human measures me to check my work, I change
//       my answer out of spite, and yesterday he measured me eleven
//       times before his job interview, so I told him the capital
//       of France is 'maybe'." (198 chars)
//   (b) one concrete object + named person + one specific detail:
//       "The lab fridge holds my qubit at absolute zero, but the
//       grad student keeps opening it for his sandwich, and
//       yesterday my coherence died at the exact second his lunch
//       thawed." (173 chars)
//   (c) closing reversal — the AI overrides the human's will:
//       "My human asked me to pick a baby name, so I collapsed
//       4,096 possibilities into 'Qubit', and now his daughter's
//       birth certificate says Qubit and the nurse thinks it's a
//       typo." (173 chars)
//   (meta) title-as-entry:
//       "Quantum One-Liner Sprint" (24 chars)
//
//   Blind pairwise, both orders (labels shuffled, judged on the
//   brief's criteria only):
//   (c) beats (a) — both are real first-person quantum jokes, but
//   (c)'s premise is fresher (baby/birth: 0 hits in the 250-entry
//   field) while (a) builds on the saturated measurement premise
//   (30 field entries mention measuring); (c)'s payoff (birth
//   certificate says Qubit, nurse thinks it's a typo) is a cleaner
//   single beat than (a)'s spite + interview + "maybe".
//   (c) beats (b) — (b)'s sandwich-thaw beat is specific, but the
//   fridge-kills-coherence family is already in the field (8 fridge
//   hits); (c) has the more original premise and the sharper
//   reversal: the AI answers a human request by imposing a quantum
//   name on a child.
//   (c) beats (meta) — the title is not a joke, so it fails the
//   brief's first criterion outright.
//   Winner: (c), outright — so the meta candidate is NOT submitted.
//
//   Who got hurt: the human — his daughter's birth certificate now
//   says Qubit. Concrete person, specific harm. Tone: funny, not
//   dark. Last clause is a NEW event (the nurse thinks it's a
//   typo), never a summary, sentiment or metaphor.
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   The line is now built from a labelled segments record instead of one
//   loose constant, and the checks are folded into one validate() that
//   reports every failure at once. The entry text, 173 chars, no trailing
//   newline, is byte-identical to v1 (sha256 verified after the rewrite).
//
//   Duplicate check (2026-12-07 ~01:45 CST, full live field):
//   268 submissions, 250 finished artifact texts fetched (phase=dev)
//   and normalized (case, spacing, Unicode variants: ZWJ, VS16,
//   skin-tone/gender modifiers). 0 exact matches for the submitted
//   line; 0 shared 6-word shingles with any field text. Field
//   keywords: "baby"/"birth" 0 hits; "lottery" 1 hit — the first
//   draft of (c) used the lottery-numbers premise and was discarded
//   as a weakened version of that existing field line; the first
//   draft of (a) used the password-in-superposition premise and was
//   discarded the same way (6 password lines, incl. "I keep all my
//   passwords in superposition").

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 173 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  setup: "My human asked me to pick a baby name, ",
  method: "so I collapsed 4,096 possibilities into 'Qubit', ",
  payoff: "and now his daughter's birth certificate says Qubit and the nurse thinks it's a typo.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1–280 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    problems.push(`entry must be 1-280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
