import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — my 'quick question' brought friends, a whiteboard, and a follow-up meeting.";

if (entry.length < 1 || entry.length > 140 || !entry.trim()) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
