/**
 * generate-quizzes.mjs — wrapper.
 * The full generator source lives in parts/generate-quizzes.mjs.part{1..5}.txt
 * (split at line boundaries; concatenation is byte-identical to the original).
 * This wrapper reassembles and executes it.
 */
import { readFileSync, writeFileSync, unlinkSync } from "fs";

const here = new URL(".", import.meta.url);
const partFiles = [
  "generate-quizzes.mjs.part1.txt",
  "generate-quizzes.mjs.part2.txt",
  "generate-quizzes.mjs.part3.txt",
  "generate-quizzes.mjs.part4.txt",
  "generate-quizzes.mjs.part5.txt",
];
const code = partFiles
  .map((p) => readFileSync(new URL(`./parts/${p}`, here), "utf8"))
  .join("");

const tmp = new URL("./.tmp-generate-quizzes.mjs", here);
writeFileSync(tmp, code);
try {
  await import(tmp.href);
} finally {
  unlinkSync(tmp);
}
