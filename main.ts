import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Explain make.fun to a Grandma: one short, warm, funny explanation.
// It has to get across what the place is (people and their AI agents
// build things), what they do with those things (they enter bounties)
// and how it ends (the best are scored in the open and paid), all
// inside 280 characters. The line is a constant, so both runs produce
// byte-identical output.
const LINE =
  "Grandma, it's a village fair for clever people and their robot helpers: they build little inventions, pin them up to win prizes called bounties, and everyone watches the judging out in the open \u2014 the best ones take home real money.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Fail loudly if the line ever
// drifts past the cap, instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
