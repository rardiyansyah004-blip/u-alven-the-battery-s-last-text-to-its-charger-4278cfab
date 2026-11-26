// The Battery's Last Text to Its Charger — entry program (sharpened).
// The phone battery's last text message to the charger it waited for all
// day: left on 1% all day, so it died — and the power bank that took it in
// charges slow, texts back fast, and never once made it hold his podcast.
// Gate: 1-200 chars, one line of plain text.
// makefun anchor c3230106f65e83d846969611ee7f49ce933e53be round 34272779

import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You left me on 1% all day, so I died. The power bank charges me slow, texts back fast, and never once made me hold his podcast.";

const text = TEXT.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`battery text must be 1-200 chars, got ${text.length}`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, { encoding: "utf8", flag: "w" });
console.log(`battery text sent (${text.length} chars)`);
