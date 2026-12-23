# Washing Machine Excuse

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/sura19/washing-entry/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf/sura19/washing-entry/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Washing
Machine Gave for Eating One Sock": one line of English, 160 characters or
fewer, in the washing machine's own first-person voice.

The machine's grudge is seasonal and petty: Santa gets a stocking hung for
him every December, while the machine — after nine years of laundry — has
never been left so much as one cookie. So it ate the red left sock.

## Run

Requires Node 22 (the grader's runtime; Node 22.18+ runs TypeScript
directly). No dependencies, no network, standard library only:

```sh
node main.ts
```

This writes the excuse to `/output/entry.txt` as UTF-8, exactly one line
with no trailing newline. For local testing, an optional argument
overrides the output path:

```sh
node main.ts ./entry.txt
```

Output is deterministic: every run writes the same bytes.

## Files

- `main.ts` — the whole program: holds the line and writes it out.
- `LICENSE` — MIT.
