// makefun-sunscreen-vampire — validates the one-line entry and copies it to /output.
// Reads entry.txt next to this file, checks it is a single non-blank line of
// 1-199 Unicode code points, then writes it byte-identical to /output/entry.txt.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const src = join(dir, "entry.txt");
const raw = readFileSync(src, "utf8");

// Strip a single trailing newline so the file content is the line itself.
// (A file written without a trailing newline is also fine — replace is a no-op.)
const text = raw.replace(/\r?\n$/, "");
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry.txt must contain exactly one line");
}
const count = [...text].length; // Unicode code points, not bytes
if (count < 1 || count > 199) {
  throw new Error(`entry must be 1-199 characters (bounty limit), got ${count}`);
}
if (!text.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`OK: ${count} characters`);
