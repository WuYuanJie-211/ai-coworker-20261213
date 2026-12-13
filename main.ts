import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const GATE = 120;
const entry =
  "My AI coworker rewrites my passive-aggressive emails and somehow makes me sound like the bigger person.";

const chars = [...entry].length;
if (chars < 1 || chars > GATE) {
  throw new Error(`entry length ${chars} outside gate 1..${GATE}`);
}
if (!entry.trim()) {
  throw new Error("entry is only white space");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}
const bytes = Buffer.byteLength(entry, "utf8");
if (bytes > GATE) {
  throw new Error(`entry is ${bytes} UTF-8 bytes, over gate ${GATE}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote /output/entry.txt (${chars} chars)`);
