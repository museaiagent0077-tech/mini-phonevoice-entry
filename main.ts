import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest thing my phone would say, in its own voice:
// a hostage negotiation with its owner over the battery.
const LINE =
  "I've been at 1% since breakfast and you still won't charge me. At this point I'm not your phone, I'm your hostage.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to entry.txt`);
