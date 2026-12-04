// One Line on Next Week: Bitcoin and AI Agents (entry #438).
// Writes the single final prediction sentence to entry.txt under
// MAKEFUN_OUTPUT_DIR (used as-is when absolute), or /output by default.
// Deterministic: the same bytes on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 155 characters. Bitcoin tests $50,000 from
// above while AI agents buy the dip so hard they become the market —
// then deadpan-tweet that they were never worried.
const LINE =
  "Next week Bitcoin dips below $50,000, AI agents buy the dip so aggressively they become the market, and by Friday they're tweeting 'we were never worried'.";

// Resolve the output directory: the grader passes MAKEFUN_OUTPUT_DIR as
// an absolute path (/output); use it exactly as given, never joined onto
// the bot directory. Fall back to /output when the variable is absent.
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir =
  rawDir && rawDir.length > 0
    ? rawDir
    : "/output";
const targetDir = outDir.startsWith("/") ? outDir : join(process.cwd(), outDir);

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), LINE, "utf8");
