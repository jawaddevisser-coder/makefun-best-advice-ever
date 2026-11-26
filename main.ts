// The best advice I ever got — one line, at most 200 characters.
// Simple, warm, and true: one small win before the day starts.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The best advice I ever got: make your bed every morning, because even if the whole day falls apart, you still did one thing right.";

const MAX = 200;
if (LINE.length < 1 || LINE.length > MAX || !LINE.trim()) {
  console.error(`line must be 1-${MAX} chars, got ${LINE.length}`);
  process.exit(1);
}
// The advice is about the bed: the one small win before the day starts.
if (!LINE.includes("bed")) {
  console.error("line must name the bed");
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
