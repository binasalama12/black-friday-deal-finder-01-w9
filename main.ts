/**
 * PRICE COMMAND — Black Friday price command board (make.fun entry).
 *
 * Entry program: copies the static board from ./app plus its rendered
 * screenshots into the harness output directory, then writes
 * dossier.json via buildDossier (site text + screenshots inlined for
 * review). The board is dependency-free HTML/CSS/JS; all deal rows are
 * baked into app/data.js from prices read at the stores in-session.
 */
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

cpSync(join(root, "app"), join(out, "app"), { recursive: true });

const shots = join(root, "screenshots");
if (existsSync(shots)) cpSync(shots, join(out, "screenshots"), { recursive: true });

writeFileSync(join(out, "dossier.json"), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
}));

console.log("PRICE COMMAND dossier written to", out);
