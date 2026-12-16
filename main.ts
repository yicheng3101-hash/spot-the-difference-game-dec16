// Monsoon Conservatory — spot the difference.
// Entrypoint the grader runs (Node 22): copies the playable static game and
// its screenshots to the output folder and writes the judging dossier with
// buildDossier from vendor/makefun-game.ts, as the kit starter does.
// Deterministic: no clock, no randomness, no network.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  const src = join(root, dir);
  if (!existsSync(src)) throw new Error("missing " + dir + "/ in repository");
  cpSync(src, join(out, dir), { recursive: true });
}

// Self-checks: 3-4 screenshots, static game, no network references.
const screenshots = readdirSync(join(root, "screenshots"))
  .filter((f) => /\.(png|jpe?g)$/i.test(f))
  .sort();
if (screenshots.length < 3 || screenshots.length > 4) {
  throw new Error("expected 3-4 screenshots, found " + screenshots.length);
}
for (const shot of screenshots) {
  const size = statSync(join(root, "screenshots", shot)).size;
  if (size < 10000 || size > 262144) throw new Error("screenshot size out of range: " + shot);
}
for (const file of ["game/index.html", "game/scene.js"]) {
  const text = readFileSync(join(root, file), "utf8");
  if (text.length < 1000) throw new Error(file + " looks truncated");
  if (/https?:\/\//.test(text)) throw new Error(file + " must not reference the network");
  if (/\b(fetch|XMLHttpRequest|WebSocket)\b/.test(text)) {
    throw new Error(file + " must not make network calls");
  }
}

// Scene catalogue sanity: every scene hides at least 7 differences.
import { createRequire } from "node:module";
const spot = createRequire(import.meta.url)(join(root, "game", "scene.js"));
let totalDifferences = 0;
for (const s of spot.SCENES) {
  if (s.diffs.length < 7) throw new Error("scene too thin: " + s.name);
  totalDifferences += s.diffs.length;
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error("main.ts: no dossier.json written: " + err.message);
  process.exitCode = 1;
}

if (totalDifferences < 28) throw new Error("too few differences: " + totalDifferences);
const sceneNames = spot.SCENES.map((s: any) => s.name + " (" + s.diffs.length + ")").join(", ");
console.log(
  "Monsoon Conservatory: " + sceneNames + " — " + totalDifferences +
  " differences, " + screenshots.length + " screenshots; dossier written to " + out,
);
