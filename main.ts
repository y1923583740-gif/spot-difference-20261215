// Double Take — hand-in entry point for the make.fun spot-the-difference bounty.
//
// The playable game is a single self-contained page (game/index.html):
// twelve procedurally painted canvas scenes, each displayed twice with
// exactly six mutated details on the twin. This program stages that page
// and the screenshots into the output directory, sanity-checks them
// against the dossier caps, and writes dossier.json using the vendored
// make.fun helper.
//
// Local check:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error("Double Take staging failed: " + message);
  process.exit(1);
}

// The game page must exist before anything is staged.
const gameDir = join(root, "game");
if (!existsSync(join(gameDir, "index.html"))) {
  fail("game/index.html is missing");
}

// Screenshots: at most four images, each within the per-image byte cap.
const shotsDir = join(root, "screenshots");
const shotFiles = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) =>
      [".jpg", ".jpeg", ".png"].includes(extname(name).toLowerCase()),
    )
  : [];
if (shotFiles.length > (caps.screenshots?.max ?? 4)) {
  fail(`found ${shotFiles.length} screenshots, cap is ${caps.screenshots?.max}`);
}
for (const name of shotFiles) {
  const bytes = statSync(join(shotsDir, name)).size;
  if (bytes > (caps.screenshots?.max_bytes ?? 262144)) {
    fail(`screenshot ${name} is ${bytes} bytes, over the ${caps.screenshots?.max_bytes} cap`);
  }
}

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, "game"), { recursive: true });
if (shotFiles.length > 0) {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  for (const name of shotFiles) {
    cpSync(join(shotsDir, name), join(outDir, "screenshots", name));
  }
}

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
  console.log(
    `Double Take staged in ${outDir}: game/index.html + ${shotFiles.length} screenshot(s), ` +
      `dossier.json ${dossier.length} bytes`,
  );
} catch (err) {
  fail("dossier build error: " + (err instanceof Error ? err.message : String(err)));
}
