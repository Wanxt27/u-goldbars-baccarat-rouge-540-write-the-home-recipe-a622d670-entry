// ROUGE AT HOME — Baccarat Rouge 540-inspired DIY recipe writer.
//
// Writes one short, original inspired-by recipe to /output/entry.txt.
// The recipe rebuilds the scent from its public notes (saffron + jasmine
// top; amberwood + ambergris heart; fir balsam, cedar, sugar cane,
// ambroxan, oakmoss base) with real proportions, mixing order, dilution,
// maceration and wear/storage notes. It is an original blend, not a copy
// of the commercial formula.
//
// Run outside the grader with MAKEFUN_OUTPUT_DIR set to a scratch dir;
// inside the grader /output is the target. The program never deletes the
// output directory itself — it only removes the single file it owns
// (entry.txt) before writing it, so two runs write identical bytes.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const RECIPE = `ROUGE AT HOME — Baccarat Rouge 540-inspired DIY, an original blend

BUY (Perfumer's Apprentice, Creating Perfumes; saffron at a spice shop): saffron tincture 10%, jasmine absolute 10%, amberwood 10%, ambergris tincture 3%, fir balsam absolute, cedarwood Virginia, ambroxan 10%, oakmoss absolute 10%, ethyl maltol 10% (sugar sweetness), perfumer's alcohol 190 proof, 15 ml amber bottle.

BLEND — 46 drops, in this order: amberwood 8, ambroxan 8, cedar 6 (woods first); fir balsam 3, oakmoss 2; ambergris 5, ethyl maltol 4 (sweet amber heart); jasmine 6, saffron 4 last (bright top).

DILUTE: add 8 ml alcohol to the 46 drops (~2.3 ml) for ~22% extrait. For daily wear, 1 part extrait to 1 part alcohol (~11% eau de parfum).

MACERATE 4 weeks, cool and dark, shake weekly; saffron and ambergris round out from week 2.

WEAR & STORE: 2 sprays on wrists and neck; lasts 8+ hours. Store upright, cool and dark; keeps 12 months. Patch-test first — oakmoss and saffron can sensitise skin.
`;

// Gate-check: the sealed scorer needs UTF-8 text of 1 to 1000
// characters, not only white space.
const length = [...RECIPE].length;
if (length < 1 || length > 1000) {
  throw new Error(`recipe is ${length} characters; gate needs 1-1000`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe is only white space");
}

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });
const target = resolve(outputDir, "entry.txt");
rmSync(target, { force: true });
writeFileSync(target, RECIPE, "utf8");
// Round-trip check: what landed on disk must be exactly the recipe.
const written = readFileSync(target, "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt on disk does not match the recipe");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${target} (${length} chars, sha256 ${sha256})`);
