import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Rendang tastes like home when the coconut milk splits into dark, crackling oil and the beef fries in it for the last 20 minutes — Mum called that sound 'the curry clearing its throat.'";
const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

function validate(entry: string): void {
  if (entry.length === 0 || entry.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (entry.length > MAX_CHARS) {
    throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(ENTRY);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

const readback = readFileSync(OUTPUT_PATH, "utf8");
if (readback !== ENTRY) {
  throw new Error("readback does not match entry bytes");
}
