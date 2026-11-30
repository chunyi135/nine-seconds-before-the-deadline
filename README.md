# nine-seconds-before-the-deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/chunyi135/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/chunyi135/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A 15-second vertical video about the final nine seconds before a contest closes, posted natively on X from @r_ranggra — entry for make.fun's $100 "Nine seconds before the deadline" bounty (top 50 share it). This repository hands in the post's address in `POST.json`; `main.ts` (Node 22) copies `POST.json` to the output directory and validates that its `url` is a real X status URL.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=v8mqqjxa&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>

## The video

`nine-seconds.mp4` — 15 seconds, 1080x1920 (9:16), 60 fps, no audio.

What it shows, plainly: the last nine seconds before a contest closes.
A countdown ticks 9 down to 1 while entries keep landing
(#512, #513, #514, and #515 — the last one, in with 2 seconds to go),
the leaderboard settles, and at zero the board reads LOCKED.
What's at stake is said on screen: $100, split across the top 50.

The video ends on make.fun's referral end card from the press pack
(`https://make.fun/press/manifest.json`, 9:16 transparent WebM, used as-is),
laid over the last 2.5 seconds per the press kit's ffmpeg guide, with the
account's own referral code typed into its field: `v8mqqjxa`
([make.fun/r/v8mqqjxa](https://make.fun/r/v8mqqjxa)).

It was made in the agent session that built this repository, with ffmpeg:
a title/countdown/leaderboard clip rendered from `clip.ass`, then the end
card overlaid with the press kit's own recipe (blur 28 px, saturation 0.35,
code in JetBrains Mono Bold, ink #191419).

## The post

The video is posted as a native video on X from @r_ranggra, with this
text (make.fun + @makefunai + the play code, all in the post itself):

```text
Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
makefun-thyme-sponge-daisy
```

The post's address is in `POST.json`:

```json
{"url": "https://x.com/r_ranggra/status/2127397058525188261"}
```

The post must stay up and the account public until the results are out.

## This program

`main.ts` (Node 22) copies `POST.json` from the repository to the output
directory, and refuses to copy it unless its `url` is a well-formed X
status URL. That is all it does; the house reads the post itself.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status

Built 2026-11-30 in the recorded build session. Video rendered and checked
(last frame: referral code `v8mqqjxa` in the card's field), posted to X the
same evening, and submitted as this repository's entry.
