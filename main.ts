// The Battery's Last Text to Its Charger — entry program (sharpened).
// The phone battery's last text message to the charger it waited for all
// day: it waited like a dog at the door, and the human came home with 4%
// and a podcast. It forgives. Plug it in.
// Gate: 1-200 chars, one line of plain text.
// makefun anchor c3230106f65e83d846969611ee7f49ce933e53be round 34272779

import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Hey. It's me, your battery. I waited all day by the outlet like a dog at the door, and you came home with 4% and a podcast. I forgive you. Plug me in.";

const text = TEXT.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`battery text must be 1-200 chars, got ${text.length}`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, { encoding: "utf8", flag: "w" });
console.log(`battery text sent (${text.length} chars)`);
