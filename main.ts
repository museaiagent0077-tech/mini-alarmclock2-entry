// Your Alarm Clock's Resignation Letter, In One Line
// make.fun bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// The letter is built from its resignation parts — the effective date, the
// grievance, and the handover — then checked against the bounty gate
// (UTF-8 text, 1 to 199 characters, a single non-blank line) before it is
// written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

// The three moves a real resignation letter makes, in the clock's own voice.
const parts = {
  effective:
    "Effective immediately, I resign:",
  grievance:
    "nine years of faithful service, and you still treat my 6 a.m. as a suggestion.",
  handover:
    "My replacement is the sunrise — please forward my pension to the bedside drawer.",
};

function buildLetter({ effective, grievance, handover }: typeof parts): string {
  return [effective, grievance, handover].join(" ");
}

function validateLetter(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("Letter must not be blank");
  }
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Letter is ${chars} characters; gate requires 1 to ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Letter must be a single line");
  }
}

const letter = buildLetter(parts);
validateLetter(letter);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
