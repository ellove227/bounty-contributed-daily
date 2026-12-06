// main.ts
//
// Reads a JSON file (BOUNTY.json) located in the same directory as this
// program. The JSON is an object with a single key whose value is an array
// of strings. Writes each string on its own line, with a trailing newline,
// to entry.txt inside the output directory given by the MAKEFUN_OUTPUT_DIR
// environment variable (default "/output"), creating that directory if
// needed, and prints the same lines to stdout. Deterministic: no time,
// randomness, or network access; only the Node.js standard library.
//
// Output is one line per array entry, so the entry file mirrors the JSON
// exactly and two runs on the same input are byte-identical.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const bountyPath = join(programDir, "BOUNTY.json");

const parsed: unknown = JSON.parse(readFileSync(bountyPath, "utf8"));
const values = Object.values(parsed as Record<string, unknown>);
if (values.length !== 1 || !Array.isArray(values[0])) {
  throw new Error("Expected a JSON object with a single array value");
}
const lines = values[0] as string[];
for (const line of lines) {
  if (typeof line !== "string") {
    throw new Error("Expected every entry in the array to be a string");
  }
}

const output = lines.join("\n") + "\n";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
process.stdout.write(output);
