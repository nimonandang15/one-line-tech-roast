import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The cloud went down for an hour, and for the first time in years the office made eye contact — then immediately filed a ticket about it.";

// Gate: 1–160 chars, UTF-8, single non-blank line.
if (line.length !== 136) {
  throw new Error(`expected 136 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
