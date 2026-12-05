import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 1-140 chars: gold is the better store of value a year out,
// because central-bank buying (321t in Q3 2026) is a price-insensitive floor,
// and the week's tape proved it — gold rose while Bitcoin fell 13% in a day.
// The line faces gold's own risk in the open: rising real yields.
const LINE =
  "Gold: central banks bought 321 tonnes in Q3 — buyers who never sell — while Bitcoin fell 13% in a day; rising real yields are its drag.";

if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  console.error(
    `entry line must be a single line of 1-140 characters, got ${LINE.length} chars`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
