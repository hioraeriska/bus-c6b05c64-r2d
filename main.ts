// One sentence in the bus's own voice: mirror, cord, and a passenger
// whose exact change outranks the person waving at the stop.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  'I saw you waving in my mirror at 8:04, but Mrs. Alvarez had just pulled my cord and said, "Don\'t stop for anyone who waves like that," and she pays exact change.';

// Guard the brief's hard edges before writing: a single line, and
// inside the 1-280 character window the scorer accepts.
const chars = [...sentence].length;
if (chars < 1 || chars > 280 || /[\r\n]/.test(sentence)) {
  throw new Error("entry must be one line of 1-280 characters");
}

const target = process.argv[2] ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), sentence, "utf8");
