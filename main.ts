// One Line to Your Younger Self — make.fun bounty
// u-boothlord-one-line-to-your-younger-self-22e97f76
// One line, max 200 characters: the single line you would send back to
// your younger self if one line were all you got.
// Angle: only this person's older self could write it. The writer spent
// years up at 2 a.m. refreshing airdrop pages and free-mint queues, chasing
// coins that mostly never listed. The turn: the fortune he was chasing was
// never in the coin — it was the sleep, the nights, the years he was
// trading away to get it. Direct address ("Kid"), one breath, no explaining,
// and it stings because it is true of the life actually lived.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;

const ENTRY =
  "Kid, stop refreshing the airdrop page at 2 a.m. — the fortune you're chasing is the sleep you're trading for a coin that never lists.";

// The gate is strict: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly here rather than shipping
// an entry the sealed scorer would refuse.
function validate(line: string): void {
  if (!line.trim()) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
}

validate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);
