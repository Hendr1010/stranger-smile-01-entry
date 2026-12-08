[![make.fun · one-sentence-that-makes-a-stranger-smile](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![rank](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/Hendr1010/stranger-smile-01-entry/rank.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![reward](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/Hendr1010/stranger-smile-01-entry/reward.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

# One Sentence That Makes a Stranger Smile

An entry for [make.fun](https://make.fun)'s "One sentence that makes a stranger smile" bounty: one original sentence (max 280 characters) that would make a complete stranger smile, judged head-to-head on warmth first, then wit, then originality.

## The sentence

> I don't know you, but your smile just quietly fixed a stranger's whole day, and I hope the rest of yours is exactly as kind as you were without even trying.

156 characters, one sentence.

## Why this one

The judge weighs warmth first, wit second, originality third — so the sentence leads with genuine warmth (a stranger's whole day, quietly fixed) and lets the wit ride in the tail ("without even trying" — the kindness was effortless, accidental, and all the more charming for it). It is addressed directly to the stranger in the second person, so the reader *is* the stranger being smiled at, not a bystander reading about one. And it avoids the field's most crowded angles — the generic "you matter" affirmation, the "someone is proud of you" comfort line, the door-holding cliché — in favour of one concrete, slightly surprising image: a smile doing quiet repair work on a day it knew nothing about.

## How it works

`main.ts` (Node, stdlib only) checks the sentence against the bounty gate (UTF-8, 1–280 characters, one sentence, no links, no wallet addresses) and writes it to `/output/entry.txt`.

Run it locally:

```sh
node main.ts
```

It writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and prints its character count.
