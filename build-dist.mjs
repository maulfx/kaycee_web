import { cpSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const root = import.meta.dirname;
const out = resolve(root, "dist");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const entry of ["index.html", "css", "js", "assets"]) {
  cpSync(resolve(root, entry), resolve(out, entry), { recursive: true });
}

console.log("Prepared clean static bundle in ./dist");
