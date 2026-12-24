# Emberfall Vale — entry dossier

## Game

Emberfall Vale is a single-file, offline open-world browser game. It draws a continuous 4,200 by 3,000 world in canvas with a seeded layout, a moving player, five named landmarks, walkable roads, and optional vehicles. The environment includes meadow, pine forest, snow, desert, coast, and Mirror Lake.

The route ties Emberfall Village, Gale Windmill, Dawnwatch Lighthouse, Crystal Cave, and Sky Shrine together. A minimap marks the route, player, landmarks, shard locations, and current target. Trees, buildings, shorelines, and landmark structures provide collision boundaries.

## Quest

Elder Mira asks the player to collect three Sun Shards, ride the ember cart to Dawnwatch Lighthouse, and return to the Sky Shrine to relight its flame. Quest text, step count, shard progress, target distance, NPC dialogue, and interaction prompts reflect the current stage. The cart travels on land and roads; the boat sails on Mirror Lake. The player can also traverse the vale on foot.

## Controls and presentation

WASD and the arrow keys move the player or steer a vehicle. Clicking a clear part of the world sets a walking destination. Shift sprints on foot and consumes stamina. E talks, enters or leaves a vehicle, and lights the shrine when the quest is ready. A day/night cycle, particles, animated water, and a minimap provide live world feedback.

## Implementation

game/index.html contains the complete game with no external files, packages, fonts, or network requests. Its map decoration is procedurally placed from a fixed seed. main.ts copies the game and screenshots into the output directory and writes dossier.json through the unchanged vendor/makefun-game.ts from the bounty kit.

## Screenshots

The four JPEG images in screenshots/ are direct captures of the running game in desktop headless Chrome: the village and Mira's quest, the coast cart and lighthouse route, the Mirror Lake boat and cave objective, and the Sky Shrine finale. JPEG keeps each real browser capture below the kit's 256 KiB image limit.

## Originality

The world, characters, names, art, dialogue, quest, and game code were created for this entry. It uses no commercial game assets or third-party media.