// Toddler negotiation: one funny line, 120 characters or fewer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type ToddlerLine = { text: string; cap: number };

const negotiation: ToddlerLine = {
  text: "Fine, I'll eat ONE broccoli, but it has to apologize first and then I get two stories and the big spoon.",
  cap: 120,
};

const toddlerWords = negotiation.text.split(/\s+/).filter(Boolean);
const toddlerCharCount = [...negotiation.text].length;
if (toddlerWords.length < 3) {
  throw new Error("a toddler negotiation needs actual bargaining");
}
if (negotiation.text.length > negotiation.cap) {
  throw new Error(`toddler line is over ${negotiation.cap} characters`);
}
if (negotiation.text.includes("\n")) {
  throw new Error("the toddler gets exactly one line");
}

const toddlerOutDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(toddlerOutDir, { recursive: true });
writeFileSync(join(toddlerOutDir, "entry.txt"), `${negotiation.text}\n`, "utf8");
console.log(`${negotiation.text} [${toddlerCharCount}/${negotiation.cap}]`);
