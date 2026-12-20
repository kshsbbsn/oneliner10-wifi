// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "When the Wi-Fi dies, I move my chair an inch closer to the router every minute until I'm basically dating it, whispering, 'We can fix this — don't leave me like this.'";

const candidates = ["/output/entry.txt", "./entry.txt"];
let written = false;
for (const path of candidates) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, entry + "\n", "utf8");
    written = true;
    break;
  } catch {
    // fall through to the next candidate
  }
}
if (!written) throw new Error("could not write entry.txt");
console.log(entry);
