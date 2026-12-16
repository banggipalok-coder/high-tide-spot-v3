# HIGH TIDE AT LOW LIGHT — every wrong tap raises the water: 8 painted harbors, 88 differences, crates float as the dock floods

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/banggipalok-coder/high-tide-spot-v3/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/banggipalok-coder/high-tide-spot-v3/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entry for the make.fun bounty **"Make the best spot the difference game"**.

## The tide law

Two painted harbors sit side by side at dusk. Tap a spot on **either**
picture where they differ. Every **wrong tap raises the harbor water**:
the animated tide climbs the quay, crates lift off the dock and float,
lamp reflections stretch, and the tide meter fills. Every **difference
you find holds the water back**. Find them all before the tide takes
the town — or the harbor floods and the scene ends.

The consequence is readable in a single still frame: water height,
floating crates, and the big **"N LEFT"** counter show exactly how
close the town is to flooding. Found differences are marked with thin
glowing **rings** — never filled badges — so the differences themselves
stay visible.

## What's inside

- **8 distinct painted harbors** — Lantern Quay, Fishmarket Dawn,
  Lighthouse Point, Crane Docks, Old Town Steps, Festival Pier, Quiet
  Moorings and Storm Market — each with its own palette, skyline,
  stalls, boats, people and props, and **11 big differences** per
  harbor (**88 total**).
- Differences are **large and varied**: whole stalls and boats vanish,
  a lighthouse appears, buildings and hulls change to contrasting
  colours, signs and crate numbers change their words, people and cats
  move along the quay, objects grow. Every one is visible at thumbnail
  size — no squinting at pixels.
- Every scene is **painted procedurally on canvas**: dusk-gradient
  skies, a low sun with a glitter path on the water, layered skylines,
  lit windows, soft shadows, animated waves and a vignette. No image
  files, no network — fully offline.
- Big **"N LEFT" counter**, tide meter, timer, score, 3 hints per
  harbor (with a plain-language clue), 1–3 stars per harbor saved
  between visits, an 8-harbor select grid with live painted
  thumbnails, and win/flood screens.
- **Keyboard + mouse**: arrows move the ring, Enter taps, Tab switches
  harbor, H asks for a hint. Synthesized WebAudio sounds (find chime,
  wrong-tap splash, win fanfare) — no audio files.

## How to play

Open `game/index.html` in a desktop browser (or serve the folder).
Pick a harbor, compare the two pictures, and tap each difference on
either side. Careful taps keep the tide down; wild guessing floods
the town.

## Build & test

- `node main.ts` — builds `dossier.json` (set `MAKEFUN_OUTPUT_DIR` locally).
- `node test.ts` — headless-Chromium logic tests: all 88 differences
  reachable by center tap, panel-B mutation consistency, tide-law
  transitions, hints, win/flood paths.
- `node shots.ts` — re-renders the four screenshots from the game itself.

## License

MIT — see [LICENSE](LICENSE).
