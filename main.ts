import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Why it lands: an outage forces real human contact, then bureaucracy
// reasserts itself — the office files a ticket about eye contact.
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

// Hardening: read the file back and verify it round-trips byte-identical
// to the line, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
