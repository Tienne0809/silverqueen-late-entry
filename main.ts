import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry I'm late — I left early, trusted the shortcut I've been bragging about for months, and spent twenty minutes proving myself wrong, one red light at a time.";

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
