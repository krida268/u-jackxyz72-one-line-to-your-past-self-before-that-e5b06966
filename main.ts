import { writeFileSync, mkdirSync } from "node:fs";
const warning = "Put the phone down — that 100x long you're about to open at 3 a.m. is liquidated in nine minutes, and you'll spend a year saying you almost called the bottom.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, warning);
