# The Friday Ship Lie-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/dickynuroctavian/makefun-friday-ship/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/dickynuroctavian/makefun-friday-ship/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

Entry for the [make.fun](https://make.fun) bounty
**"The Friday Ship Lie-Off"**
([competition page](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)).

## The brief

One line of at most 140 characters: the most convincing lie a developer tells themselves right before shipping on a Friday.

## The line

> The tests are green, the users are asleep, and whatever breaks is just Monday's feature request.

(96 characters; limit 140.)

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
checks the gate limit itself before writing, so a local run surfaces
problems before submit.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
