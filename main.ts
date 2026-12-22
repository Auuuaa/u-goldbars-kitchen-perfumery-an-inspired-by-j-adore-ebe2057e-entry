// Golden Pear Blossom — an original kitchen perfume inspired by J'adore's
// public notes (not a copy of any proprietary formula).
// Writes the recipe to entry.txt in the grader's output directory.
// Blend math: 30 drops of scent oils + 160 drops of alcohol = 10 ml at
// roughly 15% fragrance strength, a wearable eau de parfum for a beginner.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = `Golden Pear Blossom (inspired by J'adore, not a copy) - 10 ml
Use cosmetic-grade oils, perfumer's alcohol (160 drops), a clean 10 ml glass spray bottle and a dropper.
Base: white musk 3 drops, vanilla 2, cedarwood 1, blackberry 1.
Heart: jasmine 3 drops, rose 3, tuberose 2, lily-of-the-valley 2, freesia 1, orchid 1, plum 1, violet 1.
Top: pear 3 drops, melon 2, magnolia 1, peach 1, mandarin 1, bergamot 1.
Mixing: Add the base oils first, swirl in the heart oils, then the top oils. Pour in the alcohol, cap, and shake gently 30 seconds until clear.
Macerate 10-14 days in a dark cupboard, shaking daily; pear-melon sparkle melts into a jasmine-rose bouquet over warm musk, vanilla and cedar, with a blackberry whisper.
Safety: patch-test one drop on your inner elbow, wait 24 hours, and stop if it irritates; keep off broken skin and eyes, and follow each supplier's skin-safe limit.
`;

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 900) throw new Error(`gate: ${chars} chars, need 1-900`);
  if (!text.trim()) throw new Error("gate: blank text");
  const notes = [
    "pear", "melon", "magnolia", "peach", "mandarin", "bergamot",
    "jasmine", "lily-of-the-valley", "tuberose", "freesia", "rose",
    "orchid", "plum", "violet", "musk", "vanilla", "cedar", "blackberry",
  ];
  const lower = text.toLowerCase();
  for (const note of notes) {
    if (!lower.includes(note)) throw new Error(`gate: missing note ${note}`);
  }
  for (const required of ["drops", "base", "heart", "top", "macerate", "patch-test"]) {
    if (!lower.includes(required)) throw new Error(`gate: missing ${required}`);
  }
}

validate(RECIPE);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [
  process.env.MAKEFUN_OUTPUT_DIR,
  "/output",
  scriptDir,
].filter((d): d is string => Boolean(d));

let written = "";
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    const target = join(dir, "entry.txt");
    writeFileSync(target, RECIPE, "utf8");
    written = target;
    break;
  } catch {
    // Read-only candidate (grader cwd is /): try the next one.
  }
}
if (!written) throw new Error("could not write entry.txt anywhere");
console.log(`wrote ${written} (${[...RECIPE].length} chars)`);
