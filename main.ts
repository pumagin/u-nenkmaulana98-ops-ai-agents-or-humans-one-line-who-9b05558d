import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// By 2027, who earns more — AI agents or humans? Agents: they stop being
// workers paid by the hour and become toll collectors on every transaction.
const ENTRY =
  "By 2027, AI agents earn more than humans — not as workers but as toll collectors, skimming 1% off every booking, trade and ticket they touch, 24/7, across a billion transactions no human could ever reach.";

const ROOT = process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? isAbsolute(process.env.MAKEFUN_OUTPUT_DIR)
    ? process.env.MAKEFUN_OUTPUT_DIR
    : resolve(ROOT, process.env.MAKEFUN_OUTPUT_DIR)
  : join(ROOT, "out");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
