// Twin Peaks — spot-the-difference hand-in.
// The game itself is one self-contained page at game/index.html: twelve
// canvas-painted scenes, each rendered twice with six quiet mutations on
// the right-hand copy. This entry point stages the page plus screenshots
// into the output folder and writes the judging dossier via the vendored
// make.fun helper. Try it locally:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });

const shots = join(here, 'screenshots');
if (existsSync(shots)) {
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(shots, join(outDir, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('Twin Peaks staged: dossier.json is ' + dossier.length + ' bytes in ' + outDir);
} catch (err) {
  console.error('dossier build failed: ' + (err instanceof Error ? err.message : String(err)));
  process.exitCode = 1;
}
