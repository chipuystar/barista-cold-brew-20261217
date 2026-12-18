# Barista Cold Brew Concentrate

Entry for the make.fun bounty [The 3-Minute Barista Cold Brew Concentrate Formula](https://make.fun/c/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f).

![make.fun bounty](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)
![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/chipuystar/barista-cold-brew-20261217/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/chipuystar/barista-cold-brew-20261217/reward.svg)

`main.ts` writes one cold brew concentrate recipe of at most 180 characters to
`/output/entry.txt`. The formula gives exact coffee and water weights, a grind
cue, steep time, dilution ratio, and a small salt addition plus a no-squeeze
filtering step to keep bitterness down. The program validates the character
cap and the required recipe details before writing the file, and exits with an
error if either check fails.

Run it with Node 22.18 or later:

```sh
node main.ts
```
