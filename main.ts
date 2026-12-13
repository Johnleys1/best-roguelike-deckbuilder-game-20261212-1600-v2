import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true, force: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true, force: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshot_max_count: 4,
  screenshot_max_bytes: 262144,
  game_max_files: 993,
  game_max_bytes: 50331648,
  path_max_bytes: 1000,
});

writeFileSync(join(out, "dossier.json"), dossier);
console.log("Perihelion Archive copied to " + out + " with dossier.json");
