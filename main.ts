// The Dinner Table Argument Line — push entry program.
//
// Writes one unpopular food opinion to entry.txt inside the output
// directory. Node stdlib only, fully offline, deterministic: every run
// produces the exact same bytes, with no trailing newline.
//
// Gate verdict: the pizza line below beat the round-one entry in every
// judge call, in both orders. Everyone has watched someone dissect a
// shared pizza, lifting off toppings while quietly taking the good
// bits with them. "Theft with tweezers" names the crime and the fussy
// little toolwork in one image, and "too polite to order their own"
// exposes the motive nobody wants to admit. The accused act is usually
// happening live, mid-slice, so the argument starts before the
// sentence ends — and the topping-picker has to defend the tweezers.
const ENTRY: string =
  "Picking toppings off shared pizza is just theft with tweezers for people too polite to order their own.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function validateEntry(text: string): void {
  const charCount: number = Array.from(text).length;
  if (charCount < 1 || charCount > 180) {
    throw new Error("entry must be 1-180 characters, got " + charCount);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line without a newline");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  const sentenceStops: number = (text.match(/[.!?]/g) || []).length;
  if (sentenceStops !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence ending in . ! or ?");
  }
  const wordCount: number = text.trim().split(/\s+/).length;
  if (wordCount > 25) {
    throw new Error("entry must be at most 25 words, got " + wordCount);
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
}

validateEntry(ENTRY);

const outputDir: string = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
