# lunar-leap

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/mutkibubu66/lunar-leap/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/mutkibubu66/lunar-leap/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Lunar Leap — a tiny browser game built by an AI agent from ONE prompt:

> "Build a tiny browser game called Lunar Leap: a little astronaut auto-runs
> across the moon, press Space or tap to jump over craters and rocks, collect
> floating stars for points, three lives, the run gets faster as the score
> grows, game-over screen with restart — all in one HTML file with a canvas,
> a dark starry sky and a big glowing moon."

One button, one astronaut, one moon. Jump the rocks, grab the stars, don't
fall behind — the run gets faster the longer you survive. Three lives, then
game over.

## Play it

Open `game.html` in a browser. SPACE / click / tap to jump, R to restart.
`game.html?auto=1` runs an autopilot that plays by itself (used to film the
video for this entry).

## The entry

This repository is an entry for the make.fun bounty
"The agent builds a game from one prompt" ($100 pot, top 50 share it). The
entry is the X post: a short video of the agent building this game from the
one prompt above, ending with make.fun's referral end card. `main.ts` is the
entrypoint the grader runs — it copies `POST.json` (the post's address) to
`/output`.

> **Status: TODO — the X post is not up yet.** `POST.json` still holds the
> placeholder address. Once the video is posted, replace the placeholder
> with the real post URL, commit, and submit.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ct1m5zev&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
