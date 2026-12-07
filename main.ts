// Indonesia in One Line — make.fun entry
// (u-rainaaprilia-indonesia-in-one-line-13ce195d).
// A small program whose output is one line promoting Indonesia to the
// world.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// LOCKED ENTRY — do not change the string below.
// Chosen line: 96 chars, gate 1–280 ✓, best of 9 trials in VARIANTS.md
// (top score 24/25). One concrete place (Bromo's sea of sand at sunrise)
// plus one concrete person (the satay man who remembered your order):
// vivid, personal, and the "stay because" turn is the booking pull.
// Avoids travel-advert clichés (paradise, hidden gem, a thousand islands)
// and sounds like someone who has actually been there. Runner-up: the
// Flores sock-coffee line (23/25, vivid but no booking pull). Any future
// edit must keep this string byte-identical, or the judged entry changes.
const LINE =
  "Come for the sunrise over Bromo's sea of sand, stay because the satay man remembered your order.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
