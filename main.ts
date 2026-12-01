// main.ts — entry for the make.fun bounty "boost-x-daily-20261201-0600".
//
// The competition is scored from a set of X posts that quote or reply to
// posts by @makefunai. This program has one small job: take the list of
// those posts (POSTS.json, kept next to this script) and copy it into the
// output directory so the grader can read it.
//
// Inputs are resolved through two environment variables:
//   MAKEFUN_BOT_DIR    — directory holding POSTS.json (default: "/bot")
//   MAKEFUN_OUTPUT_DIR — directory the copy is written to (default: "/output")

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The list itself lives in POSTS.json; the copy below is byte-identical,
// so the grader sees exactly the URLs recorded in this repository.
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

try {
  // Make sure the destination exists before we try to write into it.
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
  console.log(`Copied ${sourcePath} -> ${targetPath}`);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy POSTS.json: ${reason}`);
  process.exit(1);
}
