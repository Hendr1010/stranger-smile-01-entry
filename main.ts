// One sentence that makes a stranger smile.
// Writes the sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Single sentence, well under 280 characters, no links, no wallet addresses.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I don't know you, but your smile just quietly fixed a stranger's whole day, and I hope the rest of yours is exactly as kind as you were without even trying.";

// Gate check, mirroring the sealed scorer: 1-280 chars of UTF-8 text,
// exactly one sentence, no links, no wallet addresses.
function verifySentence(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`sentence is ${text.length} chars, must be 1-280`);
  }
  if (text.trim() !== text) {
    throw new Error("sentence has leading or trailing whitespace");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("sentence must end with exactly one terminal period");
  }
  if (/https?:\/\/|www\.|\b0x[0-9a-fA-F]{10,}/.test(text)) {
    throw new Error("sentence must not contain links or wallet addresses");
  }
}

verifySentence(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} chars to ${join(outDir, "entry.txt")}`);
