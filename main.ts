// Tense & Consequence — entry builder.
// Copies game/ and screenshots/ to MAKEFUN_OUTPUT_DIR (or /output) and writes
// dossier.json via buildDossier from the vendored house library.
// Node standard library only.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(entryDir, "game"), join(outputDir, "game"), { recursive: true });
cpSync(join(entryDir, "screenshots"), join(outputDir, "screenshots"), { recursive: true });

const dossier = buildDossier(entryDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(`Wrote game/, screenshots/ and dossier.json (${dossier.length} bytes) to ${outputDir}`);
