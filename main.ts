import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I purged the CDN cache to fix one stale page and it purged the whole site instead — but the stale page is fixed, so I am counting this as a win.";
const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

if (!LINE.trim()) {
  console.error("error: line must not be blank");
  process.exit(1);
}
if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  console.error(
    `error: line must be ${MIN_LENGTH} to ${MAX_LENGTH} characters, got ${LINE.length}`,
  );
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: line must be exactly one line");
  process.exit(1);
}

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
