import { mkdirSync, writeFileSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "Don't click Buy: that coin is six minutes old, the dev wallet holds 40% of the supply, and your whole research was liking the ticker — in twenty minutes, you are the exit liquidity.";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
