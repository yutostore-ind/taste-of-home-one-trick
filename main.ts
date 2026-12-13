import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Rendang tastes like home when the coconut milk splits into dark, crackling oil and the beef fries in it for the last 20 minutes — Mum called that sound 'the curry clearing its throat.'";
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
