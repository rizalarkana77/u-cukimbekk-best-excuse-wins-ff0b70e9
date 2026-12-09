// Entry for "Best Excuse Wins" (make.fun).
// The brief asks for one short sentence: the funniest excuse for
// missing a deadline, judged head-to-head. Specific, unexpected and
// sayable out loud beats stock excuses, so the line gives the
// reminder app a small act of rebellion: it snoozed itself,
// unionized, and now demands weekends off before warning anyone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My reminder snoozed itself, joined a union, and now demands weekends off before it will warn me about any deadline.";

const length = [...excuse].length;
if (length < 1 || length > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${length}`);
}
if (excuse.trim() !== excuse || excuse.includes("\n")) {
  throw new Error("excuse must be one trimmed line");
}
if (/ {2,}/.test(excuse)) {
  throw new Error("excuse must not contain double spaces");
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), excuse + "\n", "utf8");
console.log(`entry.txt written: ${length} characters`);
