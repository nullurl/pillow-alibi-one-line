// The Pillow's Alibi: one funny line, in the pillow's own defence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const defence = [
  "Your Honor, I never made him late;",
  "I just held his head hostage until",
  "his dreams finished their closing credits.",
].join(" ");

function deliver(text) {
  const candidates = ["/output", join(process.cwd(), "output")];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), text + "\n", "utf8");
      break;
    } catch {
      // Fall through to the next writable location.
    }
  }
  console.log(text);
}

if (defence.length > 160 || defence.includes("\n")) {
  throw new Error("The alibi must fit on one line of at most 160 characters.");
}
deliver(defence);
