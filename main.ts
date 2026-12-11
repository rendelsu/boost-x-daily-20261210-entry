// Boost X entry for make.fun (Node 22, standard library only).
// The entry is the X posts themselves: four quotes of make.fun's newest
// posts, each from @TrialMemeKing with make.fun/@makefunai and a play code
// in its own words, and a like on each make.fun post answered.
// This program only carries POSTS.json into /output; nothing it writes
// is scored. The house reads POSTS.json from the repository and the
// posts' counts from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const BOT_DIR = process.env.MAKEFUN_BOT_DIR || "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const sourcePath = join(BOT_DIR, "POSTS.json");
const targetPath = join(OUTPUT_DIR, "POSTS.json");

let raw;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (err) {
  console.error("cannot read " + sourcePath + ": " + err.message);
  process.exit(1);
}

let data;
try {
  data = JSON.parse(raw);
} catch (err) {
  console.error("POSTS.json is not valid JSON: " + err.message);
  process.exit(1);
}

if (!data || !Array.isArray(data.posts) || data.posts.length === 0) {
  console.error("POSTS.json must hold a non-empty posts list");
  process.exit(1);
}

for (const url of data.posts) {
  if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(url)) {
    console.error("POSTS.json holds a bad post address: " + String(url));
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
writeFileSync(targetPath, raw, { mode: 0o644 });
