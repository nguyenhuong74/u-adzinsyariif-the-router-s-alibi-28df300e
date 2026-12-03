import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The router's alibi: it did not fail, it intervened at the last second.
const line =
  "I saw the tab you swore you'd closed creeping into your screen-share, so I pulled the plug. You're welcome.";

const characterCount = [...line].length;
if (
  line.trim().length === 0 ||
  characterCount > 140 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error(`Invalid entry: ${characterCount} characters`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
