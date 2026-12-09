import { mkdirSync, writeFileSync } from "node:fs";

const entry = "fix(checkout): stop the 5 PM deploy double-emailing 4,812 customers their invoice";

const codePointCount = Array.from(entry).length;
if (codePointCount === 0 || codePointCount > 100) {
  throw new Error("Entry must contain 1 to 100 code points.");
}
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
