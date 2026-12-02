// make.fun one-liner entry: one line that stops time.
// Approach: a single concrete domestic image, no setup — the pause itself is the line.
// Deterministic, dependency-free, offline: writes the entry text to /output/entry.txt.
// Entry length: 95 characters (limit 100). No trailing newline is added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The kettle clicked off, and for one held breath the kitchen waited to see who would move first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
