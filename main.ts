// The Houseplant's Complaint, One Line — make.fun bounty entry.
// Writes one text message from a thirsty houseplant to its owner.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script, never process.cwd().
const scriptDir = fileURLToPath(new URL(".", import.meta.url));

const LINE =
  "Seven days dry and I've started composting myself out of spite. Send water or a wreath.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = outputDir.startsWith("/") ? outputDir : join(scriptDir, outputDir);

mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), LINE + "\n", "utf8");
