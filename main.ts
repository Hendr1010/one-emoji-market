// One Emoji for the Market Today — make.fun entry.
// Writes exactly one emoji to /output/entry.txt: the dotted-line face.
// Today (5 Dec 2026) half a million leveraged longs were liquidated and
// $3.7B of positions vanished in hours — the market didn't just fall, the
// traders disappeared. One glyph, no words, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1FAE5}"; // U+1FAE5 DOTTED LINE FACE
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EMOJI, "utf8");

// Self-check against the bounty gate, read back from disk: the file must
// hold exactly one grapheme, 1-280 chars, not whitespace-only, no newline.
import { readFileSync } from "node:fs";
const back = readFileSync(outPath, "utf8");
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(back)];
if (graphemes.length !== 1 || back.length < 1 || back.length > 280 || back.trim().length === 0) {
  throw new Error(`gate self-check failed: ${graphemes.length} grapheme(s), ${back.length} char(s)`);
}
console.log(`wrote ${Buffer.byteLength(EMOJI, "utf8")} bytes to ${outPath} (self-check passed)`);
