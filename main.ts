import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry files are resolved relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line =
  "SOL closes December 10 at $64.80 as shorts who faded the $58.58 low buy back through the $63.85 midpoint, squeezing into year-end rebalancing bids.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1-160 characters, not only whitespace. One sentence, one exact
// SOL/USD call for tomorrow (December 10) plus its single catalyst.
const MAX_CHARS = 160;
if (line.length < 1 || line.length > MAX_CHARS || line.trim().length === 0) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
