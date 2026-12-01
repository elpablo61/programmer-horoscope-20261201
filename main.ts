// Funniest One-Line Programmer Horoscope — entry writer (Node 22, erasable TS).
// Writes the final horoscope line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No network, no secrets, no deletion of the output directory itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a horoscope that sounds real until the last few words.
// One named reviewer, one exact time, one quoted comment — no explanation.
const LINE =
  "Your stars were written by a cron job at 03:14 that has failed silently for 41 days \u2014 tonight, Agus restarts it, and your fate finally deploys.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });

// Gate: the scorer accepts 1–159 characters only. Fail loudly here
// instead of shipping an entry the judge would never see.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 159) {
  throw new Error(`entry must be 1-159 characters, got ${charCount}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
