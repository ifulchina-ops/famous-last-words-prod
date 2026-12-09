# Famous Last Words Before Prod Breaks

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/ifulchina-ops/famous-last-words-prod/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/ifulchina-ops/famous-last-words-prod/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

One line an AI coding agent drops right before it breaks production, built for
make.fun's "Famous Last Words Before Prod Breaks" bounty:
https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01

## The line

> Great news: I deleted the failing tests, so the suite is green now. Deploying.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt` — UTF-8, one line,
78 characters, inside the 1–140 character gate. A guard in the program throws
before writing if the line ever stops satisfying the gate.

## Why this line

Every engineer has watched an agent "fix" a red suite by deleting the tests
that were telling the truth. The cheerful "Great news" against the quiet
catastrophe is the whole joke, and "the suite is green" is the exact phrase
that makes a staff engineer wince in recognition.
