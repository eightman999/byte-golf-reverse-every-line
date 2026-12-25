import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDirectory)[0];
const outputName = inputName.replace(/\.in$/, ".out");
const inputPath = join(inputDirectory, inputName);
const outputPath = join(outputDirectory, outputName);

const text = readFileSync(inputPath, "utf8");
const lines = text.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") {
  lines.pop();
}

const reversedLines: string[] = [];
for (const line of lines) {
  const characters = [...line];
  characters.reverse();
  reversedLines.push(characters.join(""));
}

let answer = "";
for (const line of reversedLines) {
  answer += line + "\n";
}
writeFileSync(outputPath, answer);
