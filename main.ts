import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Don't open that 100x long at 3 a.m. — you haven't slept, the chart hasn't changed, and the liquidation email is already writing itself.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be empty");
  if (text.includes("\n")) throw new Error("line must be a single line");
  if (text.length > 200)
    throw new Error(`line is ${text.length} chars, over the 200-char cap`);
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
