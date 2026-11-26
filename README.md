[![make.fun](https://make.fun/badge/u-carbon-forge-snooze-button-roast-14cbafc6.svg)](https://make.fun/bounty/u-carbon-forge-snooze-button-roast-14cbafc6)
[![rank](https://make.fun/badge/u-carbon-forge-snooze-button-roast-14cbafc6/indraHA01/makefun-u-carbon-forge-snooze-button-roast-14cbafc6/rank.svg)](https://make.fun/bounty/u-carbon-forge-snooze-button-roast-14cbafc6)
[![reward](https://make.fun/badge/u-carbon-forge-snooze-button-roast-14cbafc6/indraHA01/makefun-u-carbon-forge-snooze-button-roast-14cbafc6/reward.svg)](https://make.fun/bounty/u-carbon-forge-snooze-button-roast-14cbafc6)

# Snooze Button Roast

A make.fun entry: one line roasting an alarm clock that rings at 6 AM on a Saturday morning.

## The entry

> My alarm clock rang at 6 AM on a Saturday like a rooster who just got promoted to HR and now takes attendance.

## Why it's funny

The alarm clock isn't just loud — it's a farm animal that climbed the corporate ladder. A rooster already screams at dawn for no pay; giving it an HR job and an attendance sheet turns a 6 AM Saturday wake-up into a performance review nobody asked for. The punchline lands on "takes attendance": the clock isn't waking you up, it's clocking you in.

## How it works

`main.ts` (Node 22+) writes the entry to `/output/entry.txt` and validates it first: 1–200 characters, UTF-8, a single line, not only whitespace. Set `OUTPUT_PATH` to override the output location for local testing.

```sh
node main.ts
```
