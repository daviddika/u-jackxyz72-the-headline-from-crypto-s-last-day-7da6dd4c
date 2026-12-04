// The Headline From Crypto's Last Day
// make.fun bounty: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// Writes ONE newspaper headline (a single line, 1-200 chars) to
// /output/entry.txt. Fully deterministic: no network, no randomness,
// no clock, no environment-dependent behaviour. Two runs produce
// byte-identical output.
//
// The headline is written in the voice of a newspaper obituary.
// Crypto is 17 years old (Bitcoin, 2009 -> 2026), so the age is literal.
// "SURVIVED BY" is the classic obituary formula; "bagholders" is the
// crypto-native word for everyone left holding the asset; and the
// silent Lamborghini dealer is the punchline - the Lamborghini was
// the symbol of crypto wealth, and its dealer's silence is the epitaph.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO DIES AT 17; SURVIVED BY MILLIONS OF BAGHOLDERS AND ONE SILENT LAMBORGHINI DEALER";

// The grader mounts /output and runs `node main.ts` from the repo root.
// An explicit output directory may be given as the first argument or via
// MAKEFUN_OUTPUT_DIR (used only for local verification runs); otherwise
// the entry goes to /output/entry.txt.
const outputDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  // Gate check, mirroring the scorer: 1-200 chars, not only whitespace,
  // a single line. Count code points, not UTF-16 units, so the length
  // the program enforces matches the length the scorer measures.
  const length = [...HEADLINE].length;
  if (length < 1 || length > 200) {
    throw new Error(`Headline is ${length} chars; must be 1-200.`);
  }
  if (HEADLINE.trim().length === 0) {
    throw new Error("Headline must not be only whitespace.");
  }
  if (HEADLINE.includes("\n") || HEADLINE.includes("\r")) {
    throw new Error("Headline must be a single line.");
  }

  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file holds exactly the headline, nothing else.
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, HEADLINE, "utf8");
  // Read back and confirm what landed on disk is byte-identical to the
  // headline; a partial write or encoding surprise must fail the run
  // loudly instead of shipping a corrupted entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== HEADLINE) {
    throw new Error("entry.txt read-back does not match the headline.");
  }
  console.log(`Wrote entry.txt (${length} chars): ${HEADLINE}`);
}

main();
