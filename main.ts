import { mkdirSync as rentMk } from "node:fs";
import { writeFileSync as rentWr } from "node:fs";
const rentDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const rentLine = "Don't 50x the rent money at 3 a.m. — that green candle liquidates in nine minutes, and your landlord won't take a screenshot of almost as payment.";
rentMk(rentDir, { recursive: true });
rentWr(`${rentDir}/entry.txt`, rentLine + "\n", "utf8");
