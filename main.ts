// Friday 5 PM Hotfix: the sharpest one-line commit message
// Node 22 — writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Revision: cut the repeated "fix", made the failure concrete ("500"),
// and let "Friday 5pm, we can go home" land as the dry punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 100;

const entry =
  "fix(checkout): empty carts no longer 500; Friday 5pm, we can go home";

if (entry.length === 0 || entry.length > LIMIT) {
  throw new Error(`entry must be 1-${LIMIT} chars, got ${entry.length}`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`${entry} (${entry.length}/${LIMIT} chars)`);
