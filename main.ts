// Museum of the Year 3000 — round 3 entry (Node 22, standard library only).
// Writes one museum label to /output/entry.txt: the label a museum in the
// year 3000 puts beside a CAPTCHA. The label is a single line of plain
// English, well under the 200-character gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "CAPTCHA, c. 2024. Humans proved they were not machines by naming traffic lights. The machines, who set the test, usually passed.";

// The gate only judges entries of 1 to 200 characters: refuse to write
// anything outside it rather than ship an entry the gate would reject.
if ([...LABEL].length < 1 || [...LABEL].length > 200) {
  throw new Error(`label is ${[...LABEL].length} characters, outside the 1-200 gate`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LABEL, "utf8");
