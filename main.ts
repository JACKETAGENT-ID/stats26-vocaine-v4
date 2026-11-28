// CaribStats — "The Caribbean in Numbers" for make.fun's best national
// statistics site bounty (vocaine entry v4). The site itself is plain static
// files under app/: a hash-routed atlas of 14 Caribbean nations with real,
// World Bank-sourced 2023 figures, hand-drawn SVG charts, and an audit note
// for every figure the World Bank does not publish. This program hands it in:
// it copies app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with the vendored make.fun library, exactly as the kit
// requires. Leave vendor/makefun-frontend.ts unchanged: the scorer rebuilds
// the dossier from its own copy and compares the two byte for byte.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and serve the site locally with `node serve.ts` (http://localhost:8080).

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A hand-in must never silently ship an empty site: check the two inputs
// exist and hold files before copying anything.
function mustHoldFiles(dir, label) {
  if (!existsSync(dir) || !statSync(dir).isDirectory()) {
    throw new Error(`CaribStats hand-in refused: ${label} is missing at ${dir}`);
  }
  const files = readdirSync(dir, { recursive: true });
  if (files.length === 0) {
    throw new Error(`CaribStats hand-in refused: ${label} at ${dir} is empty`);
  }
  return files.length;
}

const appCount = mustHoldFiles(join(here, "app"), "app/");
const shotCount = mustHoldFiles(join(here, "screenshots"), "screenshots/");

// The grader runs this program twice and demands byte-identical output, and
// a local re-run must not leave stale files behind: clear any previous copy
// of app/ and screenshots/ in the output directory before writing fresh.
for (const sub of ["app", "screenshots", "dossier.json"]) {
  const target = join(out, sub);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

// After the copy, prove the hand-in is complete before the dossier is built:
// the entry page must be present and the screenshot count must match what
// was found in the repository, or the run fails loudly instead of shipping
// a half-copied site.
function verifyHandIn() {
  if (!existsSync(join(out, "app", "index.html"))) {
    throw new Error("CaribStats hand-in refused: app/index.html did not reach /output");
  }
  const copied = readdirSync(join(out, "screenshots")).filter((f) => !f.startsWith("."));
  if (copied.length !== shotCount) {
    throw new Error(`CaribStats hand-in refused: ${copied.length} screenshots copied, ${shotCount} found`);
  }
}
verifyHandIn();

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(`CaribStats handed in: ${appCount} app entries, ${shotCount} screenshots.`);
