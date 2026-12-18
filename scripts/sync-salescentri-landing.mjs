/**
 * Copies config/salescentri-landing.json → public/.well-known/salescentri-landing.json
 * and stamps updatedAt (UTC). Runs before `vite build`.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "config", "salescentri-landing.json");
const destDir = join(root, "public", ".well-known");
const dest = join(destDir, "salescentri-landing.json");

const raw = JSON.parse(readFileSync(src, "utf8"));
raw.updatedAt = new Date().toISOString();
mkdirSync(destDir, { recursive: true });
writeFileSync(dest, JSON.stringify(raw, null, 2) + "\n", "utf8");
console.log("wrote", dest);
