import { build } from "esbuild";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const output = process.argv[2];
if (!output) throw new Error("Usage: node client/tests/build-probe.mjs /absolute/local/assets/directory");
await mkdir(output, { recursive: true, mode: 0o700 });
await build({ entryPoints: ["client/tests/browser-probe.js"], bundle: true, format: "esm",
  target: "es2022", outfile: path.join(output, "probe.js"), minify: false });
console.log("Built local-only browser probe.");
