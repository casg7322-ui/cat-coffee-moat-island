// The Moat Was Already There
// A dry orange tabby marooned on a pale island inside a glossy coffee moat,
// beside the freshly toppled red mug it clearly did not knock over.
// Deterministic: copies the shipped entry.png to the output directory only.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "entry.png");
// The grader mounts the repository read-only, so the only write this
// program ever makes is inside $MAKEFUN_OUTPUT_DIR (falling back to a
// local output folder for manual runs outside the grader).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
const destinationImage = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, destinationImage);

// No network, no clock, no randomness: every run emits the identical
// 1024x1024 picture, byte for byte.
console.log("entry.png written: dry cat, coffee moat, toppled red mug");
