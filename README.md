# valentine-ko-ja

A pixel-art "will you go out with me?" page, in Korean and Japanese.

Recreated from [valentinecar-tlzyfusn.manus.space](https://valentinecar-tlzyfusn.manus.space/) —
same five-step flow, same art, same animations, with only the language swapped.

| | live | font |
|---|---|---|
| 한국어 | **https://valentine-ko.vercel.app** | [Galmuri](https://github.com/quiple/galmuri) (SIL OFL) |
| 日本語 | **https://valentine-ja.vercel.app** | [DotGothic16](https://fonts.google.com/specimen/DotGothic16) (SIL OFL) |

## How the two builds work

One source tree, one locale file. `VITE_LOCALE` picks which set of strings, fonts and
`<html lang>` get baked into the build — there is no runtime language switcher, because
each language is deployed as its own site.

```bash
npm install
npm run dev        # 한국어
npm run dev:ja     # 日本語
npm run build      # dist/ for 한국어
npm run build:ja   # dist/ for 日本語
```

Everything a translator needs lives in `src/locales.js`.

`./deploy.sh` builds both locales and pushes each to its own Vercel project.

## Effects carried over from the original

- Hitting **NO** never navigates away. It grows the **YES** button by 40px and swaps in the
  next line of an escalating seven-step guilt trip underneath. (The button does not physically
  run away in the original either — the pressure is the size difference and the taunts.)
- Twelve pixel hearts drift up the background on randomised delays, durations and scales.
- `fadeInUp` / `bounceIn` / `fadeIn` entrances, per step, matching the original curves.
- Hard offset shadows that collapse to `0px` on `:active`, so buttons physically press down.
- Continue buttons stay grey and unclickable until a date / activity is chosen.
- The final screen pops a **1 NEW MESSAGE** badge; opening it reveals the letter and
  a **REPLY** button appears behind the modal.
- Hearts drawn purely from `box-shadow` squares — no images.

## Assets

The art, GIFs and button sprites come from the original page and are vendored into
`public/assets/`. The YES/NO sprites had their English lettering painted out so each
locale can draw its own label over the artwork.
