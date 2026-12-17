// The Perfect Iced Matcha Latte in Grams.
// Writes one short iced matcha latte recipe, in grams, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only. Deterministic: no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Iced Matcha Latte
4g ceremonial matcha, 60g hot water, 180g milk, 12g simple syrup, ice.
Whisk matcha with water until smooth. Put ice and milk in a glass, stir in syrup, then pour matcha on top for layers. Stir and drink.
Tip: do not use boiling water, or the matcha will taste bitter.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = ENTRY.trim();

// Gate: 1-500 characters, not only white space.
if (text.length < 1 || text.length > 500) {
  throw new Error(`entry is ${text.length} characters, must be 1-500`);
}
if (text.trim().length === 0) {
  throw new Error("entry must not be blank");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Read back and verify exactly what the judge will see.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  throw new Error("read-back verification failed: entry.txt differs from ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
console.log(written);
