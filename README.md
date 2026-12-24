# Emberfall Vale

[![Make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Rank](https://make.fun/badge/best-open-world-game-20261224-0000/xiesumu030913-bot/emberfall-vale/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Reward](https://make.fun/badge/best-open-world-game-20261224-0000/xiesumu030913-bot/emberfall-vale/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

Emberfall Vale is a complete, original open-world game in one static HTML file. It runs offline in desktop Chrome and draws its world, characters, vehicles, landmarks, and HUD on a canvas.

## Play

Open game/index.html in Chrome. The title screen starts with a click or Enter.

- WASD or arrow keys: walk, drive, or sail
- Click a clear point in the world: walk toward it
- Shift: sprint on foot
- E: talk, board or leave a vehicle, or light the shrine

## The vale

Cross a seeded 4,200 by 3,000 world with meadow, pine forest, snow, desert, lake, and coast. Five landmarks mark the main route: Emberfall Village, Gale Windmill, Dawnwatch Lighthouse, Crystal Cave, and Sky Shrine. A minimap shows the player, landmarks, shard locations, and the current objective.

Walk the paths and roads, take the ember cart along the coast, or sail Mirror Lake in the boat. Water, trees, buildings, and landmark structures block movement where they should.

## The quest

Meet Elder Mira in the village, gather three Sun Shards, drive the cart to Dawnwatch Lighthouse, then reach the Sky Shrine and relight its flame. Quest progress, shard count, route distance, interaction prompts, and dialogue update as the task advances. The vale has a full day and night cycle.

## Build output

The entry uses Node 22.18 or later and the supplied make.fun dossier library. From the repository root, run:

    MAKEFUN_OUTPUT_DIR=out node main.ts

That copies game/ and screenshots/ to out/ and writes out/dossier.json. The output is checked by the kit's buildDossier function. out/ is ignored by Git.

## Files

- game/index.html — the complete browser game
- main.ts — output builder and dossier verification
- vendor/makefun-game.ts — unchanged library from the bounty kit
- screenshots/ — four direct browser captures: village, coast cart, Mirror Lake boat, and Sky Shrine
- dossier.md — design and implementation notes
- LICENSE — MIT
