import { build } from "esbuild";
import { mkdir } from "node:fs/promises";
const directory = process.argv[2];
if (!directory) throw new Error("Provide a local assets directory");
await mkdir(directory, { recursive: true });
await build({ entryPoints: ["client/tests/flight-scene-probe.js"], bundle: true, format: "esm",
  target: "es2022", outfile: directory + "/probe.js", minify: true });
console.log("Built local V2 scene contract probe.");
