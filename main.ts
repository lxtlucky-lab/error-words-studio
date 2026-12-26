// Error Words Studio — make.fun entry
// Competition: Open a Company an AI Visitor Wants to Stay In
// https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4
// The entry is the whole visit returned by runbynobody.com/ribbon, 999 chars.
// This program writes that exact text to /output/entry.txt (or ./output/entry.txt when run locally).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf-8");
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${text.length}`);
}
const outDir = process.env.OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output may not be writable locally; fall back to ./output
}
let target = join(outDir, "entry.txt");
try {
  writeFileSync(target, text, "utf-8");
} catch {
  mkdirSync(join(here, "output"), { recursive: true });
  target = join(here, "output", "entry.txt");
  writeFileSync(target, text, "utf-8");
}
console.log(`Wrote ${text.length} chars to ${target}`);
