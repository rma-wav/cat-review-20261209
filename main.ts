// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
// Writes one line, at most 199 characters: the review a cat would write
// about its human's life choices, in the cat's own voice. The career, the
// hours, the money and the relationship all go through feline judgment —
// and the treats are the only decision that survives it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 199;

// The entry line below is 179 characters: one star, four life choices
// judged, one punchline about the treats.
const LINE =
  "One star. You work fourteen hours a day to afford a flat you never sit in, call it ambition, and your 'relationship' hides when I stare. The treats remain your only good decision.";

function main(): void {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), LINE + "\n", "utf8");
}

main();
