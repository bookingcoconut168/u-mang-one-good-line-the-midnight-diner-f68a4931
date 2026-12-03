import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "At 2AM the diner cook slides the last plate across the counter to a regular who has said nothing all night and somehow said everything.";

// Gate: entry must be 1-140 chars, one sentence about a midnight diner.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
