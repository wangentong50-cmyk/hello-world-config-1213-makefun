import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse splits the config into the tiny part that does the job and
// the huge part that exists purely to undo it safely.
const doing = "only 12 lines print Hello World";
const undoing =
  "the other 388 configure the feature flag, canary rollout and rollback in case the greeting needs to be urgently un-said";
const entry = `In my defence, ${doing}; ${undoing}.`;

// Structural check: the arithmetic must add back up to the 400 lines in
// the brief, and the payoff must be the un-saying, not a stock punchline.
const claimed = entry.match(/\d+/g)?.map(Number) ?? [];
if (claimed[0] + claimed[1] !== 400) throw new Error("gate: lines do not sum to 400");
if (!entry.includes("Hello World") || !entry.endsWith("un-said."))
  throw new Error("gate: greeting or payoff missing");
if (/\b(scalable|enterprise|best practice|synergy)\b/i.test(entry))
  throw new Error("gate: stock corporate filler");
// Gate: one line, 1-300 characters.
if (entry.length < 1 || entry.length > 300 || entry.includes("\n"))
  throw new Error(`gate: ${entry.length} chars outside 1-300 or multiline`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
