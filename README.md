# Product Photo Prompt: seven slots, one filled mug example

[![bounty](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/xiaoxi68ui/makefun-product-photo-prompt/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/xiaoxi68ui/makefun-product-photo-prompt/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Entry for the make.fun bounty **"The Product Photo Prompt
Formula"**:
<https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b>

## The formula

One fill-in template where every photographic decision is a
named slot a seller swaps without touching the rest: PRODUCT
(item, material, color, size cue), ANGLE, BACKGROUND, LIGHT,
LENS, STYLE, and props, with the failure modes locked out
(no hands, no added text, no watermark, square crop). The
filled example runs the same slots for a matte sage ceramic
mug, so the template reads as copy-paste, not theory.

Gate self-check: 747 characters (cap 780), 110 words (under
120), formula plus one filled example.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. `main.ts` writes the entry
to `entry.txt` in the output directory (`/output` in the
grader), guards the character and word gates, and verifies
the bytes after writing. `output/entry.txt` in this repo
holds the same text.
