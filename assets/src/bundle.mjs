import * as esbuild from "esbuild";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..", "..");
const entryPoint = resolve(__dirname, "js", "app.js");
const outFile = resolve(rootDir, "assets", "js", "theme.js");
const outDir = dirname(outFile);

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

await esbuild.build({
  entryPoints: [entryPoint],
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2019"],
  outfile: outFile,
  banner: {
    js: "/* Neptun Electrical Services — compiled theme script */",
  },
});

console.log(`Built ${outFile}`);
