// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry itself is the X posts: up to four posts from one public X account,
// each quoting a different one of @makefunai's newest posts and carrying the
// bounty link plus that post's play code. This program only hands POSTS.json
// over to the grader: it copies POSTS.json from the repository root into the
// output directory and exits 0. Nothing this program writes is scored.
//
// POSTS.json currently holds the placeholder {"posts": []}. Replace it with
// the real post URLs before submitting.
//
// Local run (outside the grader's container, where MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

try {
  copyFileSync(source, target);
  console.log(`POSTS.json copied to ${target}`);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
