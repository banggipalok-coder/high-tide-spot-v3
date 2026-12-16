// Entrypoint for the HIGH TIDE AT LOW LIGHT submission.
//
// The playable artifact lives in game/index.html as a single offline page.
// When the scorer runs this file it expects a staged output folder that
// contains a copy of game/, a copy of screenshots/, and a dossier.json
// produced by the vendored helper. This module performs that staging.
//
// Manual check from the repository root:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

function repositoryRoot(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.length > 0 ? configured : "/output";
}

function stageStaticAssets(root: string, target: string): void {
  mkdirSync(target, { recursive: true });

  const gameSource = join(root, "game");
  const gameTarget = join(target, "game");
  cpSync(gameSource, gameTarget, { recursive: true });

  const shotsTarget = join(target, "screenshots");
  mkdirSync(shotsTarget, { recursive: true });

  const shotsSource = join(root, "screenshots");
  if (existsSync(shotsSource)) {
    cpSync(shotsSource, shotsTarget, { recursive: true });
  }
}

function gateLimits(): DossierCaps {
  return {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };
}

function main(): void {
  const root = repositoryRoot();
  const target = outputDirectory();

  stageStaticAssets(root, target);

  const stagedIndex = join(target, "game", "index.html");
  if (!existsSync(stagedIndex)) {
    console.error(`staging incomplete: expected game page at ${stagedIndex}`);
    process.exitCode = 1;
    return;
  }

  try {
    const payload = buildDossier(target, gateLimits());
    const dossierPath = join(target, "dossier.json");
    writeFileSync(dossierPath, payload);
    console.log(`wrote ${dossierPath} (${payload.byteLength} bytes)`);
  } catch (error) {
    if (error instanceof DossierError) {
      const capNote = error.limit ? ` [limit: ${error.limit}]` : "";
      console.error(`dossier build failed: ${error.message}${capNote}`);
      process.exitCode = 1;
      return;
    }
    throw error;
  }
}

main();
