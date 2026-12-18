// Copies each issue's images from content/issues/NNN/ to public/issues/NNN/ so they're served at /tomorrow/issues/NNN/<file>.
import { readdirSync, mkdirSync, copyFileSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
const SRC = "content/issues", DST = "public/issues";
rmSync(DST, { recursive: true, force: true });
for (const dir of readdirSync(SRC)) {
  const from = join(SRC, dir);
  if (!statSync(from).isDirectory()) continue;
  mkdirSync(join(DST, dir), { recursive: true });
  for (const f of readdirSync(from)) if (/\.(webp|png|jpe?g|gif|avif|svg)$/i.test(f)) copyFileSync(join(from, f), join(DST, dir, f));
}
console.log("issue images copied to public/issues");
