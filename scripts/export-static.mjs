import { readFile, writeFile } from "node:fs/promises";

const [sourcePath, outputPath] = process.argv.slice(2);
const source = await readFile(sourcePath, "utf8");
const match = source.match(/const page = `([\s\S]*?)`;\n\nexport default/);

if (!match) {
  throw new Error("The static HTML page could not be extracted from worker/index.js.");
}

await writeFile(outputPath, match[1], "utf8");
