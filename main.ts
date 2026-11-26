import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I evicted that glass for squatting in my sunbeam all morning — the floor suits it, the spot is mine again, and I would do it louder next time.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
if (!/glass/i.test(ENTRY)) {
  throw new Error("entry must excuse knocking a glass off the table");
}
if (Buffer.byteLength(ENTRY, "utf8") > 600) {
  throw new Error("entry must be at most 600 bytes");
}
if (ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
