// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm, funny explanation of make.fun, addressed to a
// grandma who has never heard of it, to entry.txt in the output directory.
// The line has to carry four facts inside 280 characters: people and their
// AI agents build things, they enter bounties, the best are scored in the
// open, and the best are paid. A village bake-off is the analogy a grandma
// already knows: bakers, a crowd watching the judging, and a prize for the
// tastiest entry. "Bounties" is kept as the real word, glossed right away
// as "little prize contests" so no jargon is left standing.

import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Every fact the judge requires, as a word the line must carry.
const REQUIRED_WORDS = ["bakers", "bounties", "judging", "money"];

const EXPLANATION =
  "Grandma, imagine your village bake-off, but the bakers are people with robot helpers: " +
  "they bake little computer programs, enter them in bounties \u2014 little prize contests \u2014 " +
  "and everyone watches the judging. The tastiest ones take home real money!";

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_BOT_DIR || "";
  if (fromEnv) return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const text = EXPLANATION.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry is ${text.length} characters, must be 1-280`);
  }
  const lower = text.toLowerCase();
  for (const word of REQUIRED_WORDS) {
    if (!lower.includes(word)) {
      throw new Error(`entry is missing a required fact word: ${word}`);
    }
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  chmodSync(target, 0o644);
  // Read the file back: the grade must see exactly what we wrote.
  if (readFileSync(target, "utf8") !== text + "\n") {
    throw new Error("entry.txt read-back does not match the entry text");
  }
  console.log(`wrote ${target} (${text.length} characters)`);
}

main();
