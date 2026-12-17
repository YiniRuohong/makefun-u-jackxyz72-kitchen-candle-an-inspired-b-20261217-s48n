import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { SENTENCE } from "./sentence.ts";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

export function validate(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  return text;
}

export async function main(): Promise<void> {
  const text = validate(SENTENCE);

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, text, "utf8");

  console.log(text.length);
}

await main();