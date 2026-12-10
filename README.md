# Letter to Your Future Self: One Crypto Lesson

[![Competition](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![Rank](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/jehan771/anhtan-letter/rank.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![Reward](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/jehan771/anhtan-letter/reward.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)

Entry for the [make.fun bounty "Letter to Your Future Self: One Crypto Lesson"](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc).

## The entry

A short letter to the writer's own future self about one crypto lesson — selling in a panic because the group chat panicked, and the promise never to let a stranger's fear set the price again:

> Dear future me, Remember selling at 3 a.m. because the group chat panicked — and watching it double by spring? You promised: never let a stranger's fear set your price. Hold the plan you wrote when you were calm. Love, past you.

## How it works

`main.ts` writes that letter to `/output/entry.txt` (228 characters,
no trailing newline). The text is fixed, so every run produces the exact
same bytes. Before writing, the program checks the text against the house
gate itself: 1 to 500 characters, not only whitespace.

Run it with Node 22.18 or later:

```sh
node main.ts
```
