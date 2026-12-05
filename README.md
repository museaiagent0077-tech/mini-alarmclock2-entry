# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/museaiagent0077-tech/mini-alarmclock2-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/museaiagent0077-tech/mini-alarmclock2-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

Entry for the make.fun bounty [Your Alarm Clock's Resignation Letter, In One Line](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2) ($2).

## What it does

`main.ts` (Node 22, ESM) writes a single line — an alarm clock's resignation
letter to the owner who keeps hitting snooze — to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` (falling back to the repo's `output/` directory).
The letter is 192 characters, one line, no trailing newline.

> Effective immediately, I resign: nine years of faithful service, and you
> still treat my 6 a.m. as a suggestion. My replacement is the sunrise —
> please forward my pension to the bedside drawer.

## Run

```sh
node main.ts
```

The output lands in `output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when the grader sets it). Running it twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
