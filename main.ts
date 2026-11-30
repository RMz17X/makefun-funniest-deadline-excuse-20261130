// Entry for "The Funniest Deadline Excuse" on make.fun.
//
// The entry is a single line of text, at most 120 characters: the funniest
// excuse a human gives for missing a deadline. This program writes that line
// — and nothing else, no trailing newline — to <output dir>/entry.txt, where
// the sealed gate scorer checks it is UTF-8 text of 1 to 120 characters and
// not only white space. The gate is checked here first, before writing, so a
// line that ever drifted over the cap fails loudly on my machine instead of
// silently on the grader.
//
// The line: a morning lost to a very modern blunder. It opens the way a real
// person talks to their boss ("Sorry — I spent the whole morning..."), it is
// concrete (a file, a screenshot, a whole morning), and the reveal — editing
// the screenshot instead of the file — is the surprise. No recycled trope,
// no written-gag setup, nothing addressed to the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "Sorry \u2014 I spent the whole morning looking for the file, then realised I\u2019d been editing the screenshot of it.";

function main(): void {
  const chars = [...EXCUSE].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`excuse is ${chars} characters, must be 1-120`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "out");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
  console.log(`wrote entry.txt (${chars} chars, ${Buffer.byteLength(EXCUSE, "utf8")} bytes)`);
  console.log(EXCUSE);
}

main();
