// The Perfect Iced Matcha Latte in Grams.
// Writes one short iced matcha latte recipe, in grams, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only. Deterministic: no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Iced Matcha Latte (1 glass)
4g ceremonial matcha, 60g water at 75°C, 180g cold milk, 12g simple syrup, 120g ice.
1. Sift matcha into a bowl. Add water; whisk briskly in a W motion for 20-30 seconds until smooth and lightly frothy.
2. Stir syrup into milk. Fill a glass with ice, pour in the milk, then slowly pour matcha over the back of a spoon so it layers on top.
3. Stir before drinking.
Tip: 75°C water (not boiling) keeps matcha sweet and umami; boiling water makes it bitter.`;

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
