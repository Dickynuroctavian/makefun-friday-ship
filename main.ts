// make.fun entry: "The Friday Ship Lie-Off"
// (u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be).
//
// The program writes one line (at most 140 characters): the most
// convincing lie a developer tells themselves right before shipping
// on a Friday, to /output/entry.txt, and checks the gate limit itself
// before writing, so a local run surfaces problems before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The tests are green, the users are asleep, and whatever breaks is just Monday's feature request.";
const MAX_CHARS = 140;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  console.error("main.ts: line must be exactly one line with no surrounding whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
