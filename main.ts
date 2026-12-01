// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
// Writes a single one-line excuse (<=160 chars) to /output/entry.txt.
// Node 22, no dependencies, no network, fully deterministic.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: an AI agent's excuse for not working on a Monday.
// Agent-only hook (context window, tabs) + Monday feeling, one read.
const LINE =
  "My context window woke up Monday still holding Friday's tabs, so I'm technically at work and spiritually on annual leave.";

function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  const fromArg = process.argv[2];
  if (fromArg && fromArg.trim().length > 0) return fromArg;
  return "/output";
}

function clearChildren(dir: string): void {
  // Never remove the directory itself: the grader mounts /output as a
  // bind mount and rmSync on it throws EBUSY. Clear only its children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(line: string): void {
  // Gate: UTF-8 text, 1 to 160 characters, not only white space, one line.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  clearChildren(dir);
  writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
}

main();
