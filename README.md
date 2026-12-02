# The Dinner Table Argument Line

[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Zikri167/makefun-dinner-table-02/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Zikri167/makefun-dinner-table-02/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

One sharp sentence, one unpopular food opinion, built to start an argument
at any dinner table:

> Picking toppings off shared pizza is just theft with tweezers for people too polite to order their own.

Why this line: everyone has watched someone dissect a shared pizza,
lifting off the pepperoni they claim not to want and quietly taking the
good bits with it. Calling that "theft with tweezers" names the crime
and the fussy little toolwork in one image, and "too polite to order
their own" exposes the motive nobody at the table wants to admit. The
accused act is usually happening live, mid-slice, so the argument
starts before the sentence ends. The line runs 103 characters in 18
words: one breath, nothing padded.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dinner-push-out node main.ts
cat /tmp/dinner-push-out/entry.txt
```

## How it works

`main.ts` holds the entry as a single constant and validates it before
writing: one line with no newline, 1 to 180 characters, at most 25
words, never whitespace only, and exactly one sentence ending in a full
stop. It then writes the entry as UTF-8 with no trailing newline to
`entry.txt` inside the output directory taken from
`MAKEFUN_OUTPUT_DIR`, falling back to `OUTPUT_DIR`, then to `/output`,
creating the directory when it does not exist yet. Node standard
library only, fully offline, and deterministic: every run produces the
exact same bytes.

---

Entered on [make.fun](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) — The Dinner Table Argument Line.
