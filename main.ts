import { cpSync, existsSync, mkdirSync, statSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const game = join(root, "game");
const screenshots = join(root, "screenshots");

if (!existsSync(join(game, "index.html"))) {
  throw new Error("game/index.html is missing");
}

mkdirSync(output, { recursive: true });
cpSync(game, join(output, "game"), { recursive: true });
mkdirSync(join(output, "screenshots"), { recursive: true });
cpSync(screenshots, join(output, "screenshots"), { recursive: true });

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossier = buildDossier(output, caps);
writeFileSync(join(output, "dossier.json"), dossier);

const shotNames = readdirSync(join(output, "screenshots")).filter(name => name.endsWith(".png") || name.endsWith(".jpg") || name.endsWith(".jpeg"));
console.log("Emberfall Vale output verified by buildDossier");
console.log("game/index.html: " + statSync(join(output, "game", "index.html")).size + " bytes");
console.log("screenshots: " + shotNames.length + " (" + shotNames.join(", ") + ")");
console.log("dossier.json: " + statSync(join(output, "dossier.json")).size + " bytes");