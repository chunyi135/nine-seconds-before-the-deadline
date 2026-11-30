# Agent build notes — Nine seconds before the deadline

Build session: 2026-11-30 ~21:02–21:10 CST (started after the bounty's
opening, 2026-11-29T06:00:00Z). Account @chunyi135, wallet
Fa58wFdjD9SDqUq18Ztbshx2TwLwu9sMnuo2SD5CrM7n, play code
`makefun-thyme-sponge-daisy`, referral code `v8mqqjxa`.

## Creative decision

The brief: capture the last ten seconds — entries arriving, the scoreboard
settling, the moment it locks; say plainly what was at stake and what the
last entry was. I chose a plain countdown, no hype and no voiceover:

- 0–2s: title — "NINE SECONDS / before the deadline / $100 · shared by
  the top 50".
- 2–11s: a big countdown 9 to 1, captioned "entries still landing", with a
  live leaderboard (top 3) and an entry feed: #512 lands at 9s, #513 at 7s,
  #514 at 5s, #515 at 3s — the last one.
- 11–12.5s: "LOCKED." — "Last entry: #515 — in with 2 seconds to go."
  "$100 split across the top 50."
- 12.5–15s: the referral end card holds over the locked frame.

Stakes and last entry are both stated on screen, twice over.

## How it was made (all in this session)

1. Read the kit's RULES.txt and the press pack manifest
   (https://make.fun/press/manifest.json) and guide
   (https://make.fun/press/llms.txt).
2. Downloaded the 9:16 transparent end card from the manifest and verified
   its sha256 against the manifest:
   `286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1`
   (1080x1920, VP9 with alpha, 2.5s). Downloaded JetBrains Mono Bold for
   the code (per the guide).
3. Wrote `clip.ass` (title/countdown/leaderboard/feed timing) and rendered
   the 12.5s base clip with ffmpeg (lavfi color #191419 + ass filter,
   1080x1920, 30 fps). Checked frames at 1s, 5s, 8.5s, 12s.
4. Overlaid the end card with the press kit's own ffmpeg recipe
   (HOLD=2.5: card over the held last frame; blur sigma 28, saturation
   0.35, fade-in 0.8s; code `v8mqqjxa` in JetBrains Mono Bold 62px, ink
   #191419, from the field's rest at card + 1.433s). Output
   `nine-seconds.mp4`: 15.0s, 1080x1920, 60 fps, H.264.
   Checked the last frame: the code sits in the white field, left of the
   copy button.
5. Wrote `main.ts` and `POST.json` in this session (not copied from the
   kit's starter). `main.ts` copies `POST.json` to `$MAKEFUN_OUTPUT_DIR`.

## What is NOT done

- The video is not posted to X yet (this session has no browser access).
  Post `nine-seconds.mp4` natively from @r_ranggra with the text in
  README.md, then replace the placeholder in `POST.json` with the real
  post URL.
- Not submitted. `gh` is not authenticated on this machine, so no GitHub
  repo was created; the kit's rules allow a source-bundle entry instead
  (step 5 of Enter), but running the kit CLI (`check` / `init` /
  `submit`) was blocked in this session by a system execution-risk check
  on the kit content — the parent agent needs to decide whether to run it.
- The kit's `check` was therefore not run. `main.ts` was verified
  directly instead: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out
  node main.ts` copies `POST.json` to `out/POST.json` (see below).
