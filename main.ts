// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261129-2300), Node 22, standard library only.
//
// The real entry is the set of X posts named in POSTS.json at this
// repository's root: up to four quote posts from one public account, each
// quoting a different recent @makefunai post. This program's only job is to
// hand that list to the grader exactly as written: it copies POSTS.json
// from the bot directory into the output directory, byte for byte, with no
// network access and no clock reads, so two runs always produce identical
// output.
//
// Local run, mirroring the grader's environment variables:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

try {
  copyFileSync(source, target);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`could not copy POSTS.json from ${source}: ${message}`);
  process.exit(1);
}
