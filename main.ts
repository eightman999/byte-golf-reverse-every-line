import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDir)[0];
const outputName = inputName.endsWith(".in")
  ? inputName.slice(0, -3) + ".out"
  : inputName;

const text = readFileSync(join(inputDir, inputName), "utf8");

const rows = text.split("\n");
if (rows[rows.length - 1] === "") {
  rows.length -= 1;
}

let result = "";
for (const row of rows) {
  result += [...row].reverse().join("") + "\n";
}

writeFileSync(join(outputDir, outputName), result);
