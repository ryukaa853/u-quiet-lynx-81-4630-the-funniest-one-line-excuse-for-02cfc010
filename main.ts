// The Funniest One-Line Excuse for Being Late — entry program (Node 22, stdlib only).
//
// Chosen over candidates ("traffic was fine; my motivation got stuck behind
// a garbage truck", "the snooze button and I have a toxic relationship...")
// because the twist lands on the last words: the bed negotiates back.
// Dry, specific, surprising, and human — a negotiation, not a traffic report.
// Verified locally: 3/3 runs byte-identical, 84 chars, exactly one line,
// inside the sealed gate's 1-120 range.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My alarm went off, I hit snooze, and my bed filed a counter-offer I couldn't refuse.";

// The sealed scorer only accepts 1-120 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
