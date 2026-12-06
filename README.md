[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/abyc2255/lantern-keeper-willow-hollow/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/abyc2255/lantern-keeper-willow-hollow/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# 柳洼守灯人 — The Lantern Keeper of Willow Hollow

A point-and-click adventure for the [make.fun best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). Dusk has fallen on Willow Hollow: the shrine door is locked, the stone lantern is dark, and old keeper A-Deng has guarded the shrine lamp for thirty years. Help him light the lane again — fish the brass key out of the well, catch a firefly in your glass jar, light the stone lantern, and open the shrine door.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with `node serve.ts` and visit http://localhost:8080). No network, no build step: the whole game is static files under `game/`, drawn on canvas with plain JavaScript, sounds synthesized with WebAudio.

- **Click** a hotspot to use it — the well, the fireflies, the stone lantern, the shrine door, the keeper, the black cat. Hovering a hotspot shows its name.
- **Tab** cycles the hotspots, **Enter** uses the focused one, **Esc** closes a dialogue.
- The **inventory strip** at the bottom holds your glass jar and, once found, the brass key. Click an item to look at it.
- The keeper remembers what you have done: talk to him at each step and his lines change.

The puzzle chain, in story order: well → brass key → fireflies → glowing jar → stone lantern → shrine door → the ending.

## Layout

- `game/index.html` — the page; `game/src/` holds one file per job: `main.js` (boot, loop, input), `scene.js` (painting Willow Hollow), `hotspots.js` (clickable places), `story.js` (state, puzzle chain, dialogue lines), `inventory.js` (the strip), `dialogue.js` (the dialogue box), `audio.js` (WebAudio sounds), `shots.js` (screenshot staging via `?shot=`).
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `screenshots/` — three real renders of the game's own code: the lane at dusk, mid-play with the keeper talking, and the lit ending.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## License

MIT — see [LICENSE](LICENSE).
