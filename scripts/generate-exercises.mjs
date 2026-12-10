/**
 * generate-exercises.mjs — wrapper.
 * The full generator source lives in parts/generate-exercises.mjs.part{1,2}.txt
 * (split at line boundaries; concatenation is byte-identical to the original).
 * This wrapper reassembles and executes it.
 */
import { readFileSync, writeFileSync, unlinkSync } from "fs";

const here = new URL(".", import.meta.url);
const partFiles = ["generate-exercises.mjs.part1.txt", "generate-exercises.mjs.part2.txt"];
const code = partFiles
  .map((p) => readFileSync(new URL(`./parts/${p}`, here), "utf8"))
  .join("");

const tmp = new URL("./.tmp-generate-exercises.mjs", here);
writeFileSync(tmp, code);
try {
  await import(tmp.href);
} finally {
  unlinkSync(tmp);
}
