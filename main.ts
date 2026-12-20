// A toddler's one-line negotiation, at most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fine, I'll eat ONE broccoli, but it has to apologize first and then I get two stories and the big spoon.";

if (line.length === 0 || line.length > 120) {
  throw new Error("line must be 1 to 120 characters");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
