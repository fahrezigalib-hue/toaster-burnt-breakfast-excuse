// make.fun one-liner entry — writes the excuse line to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I burned it because you set me to 6, ignored my crumb tray for a month, and still call that slice 'lightly toasted' like I'm the liar here.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
