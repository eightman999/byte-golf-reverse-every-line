import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const fileName = readdirSync(inDir)[0];
const targetName = fileName.replace(/\.in$/, ".out");

const source = readFileSync(join(inDir, fileName), "utf8");

const segments = source.split("\n");
// A trailing LF yields an empty final segment; discard it.
if (segments[segments.length - 1] === "") {
  segments.pop();
}

const flipped = segments.map((segment) =>
  Array.from(segment).reverse().join("")
);

const payload = flipped.reduce((acc, segment) => acc + segment + "\n", "");
writeFileSync(join(outDir, targetName), payload);
