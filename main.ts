import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { SENTENCE } from "./sentence.ts";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

async function main(): Promise<void> {
  const text: string = SENTENCE;

  if (/\s$/.test(text)) {
    throw new Error("entry must not end with trailing whitespace");
  }

  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, text, "utf8");

  console.log(text.length);
}

await main();