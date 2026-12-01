// Lunar Leap — make.fun entry for post-x-the-agent-builds-a-game-from-20261201-0800.
// The entry is the X post: an AI agent built the tiny browser game Lunar Leap
// (game.html) from one prompt, filmed it, and posted the video on X. This
// program is the entrypoint the grader runs (Node 22): all it has to do is
// copy POST.json — the post's address — from the repository to /output, where
// the gate reads it. Nothing it writes about the post is scored; the house
// reads the post's views and interactions from X itself.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
