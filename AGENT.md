# AGENT.md — one-line-tech-roast

Build notes for the Makefun "One-Line Tech Roast" entry (u-hamsyh-one-line-tech-roast-9db19b54).

- `main.ts` is the whole program: it asserts the line is exactly 136 characters with no newline, creates `/output`, and writes the line to `/output/entry.txt` with no trailing newline.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 138 — 136 chars, with the em dash counting 2 bytes in UTF-8).
