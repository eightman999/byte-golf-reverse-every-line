// Approach: read the only input file as UTF-8 text and split it on LF.
// Drop the empty piece a trailing LF leaves behind, then reverse each
// line code point by code point using the spread operator and
// Array.prototype.reverse. Join the lines back together with LF
// endings and write the result to the output file.
// Spreading a string iterates its code points, so a character past
// U+FFFF stays whole instead of splitting into surrogate halves.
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
