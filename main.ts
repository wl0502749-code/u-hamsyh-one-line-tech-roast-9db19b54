// One-Line Tech Roast — entry for make.fun bounty
// u-hamsyh-one-line-tech-roast-9db19b54
//
// The program writes exactly one line of text to /output/entry.txt.
// Gate: UTF-8 text, 1 to 160 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The roast: an LLM's apology loop, billed by the token.
// It roasts AI itself (the model's endless self-correction + token
// pricing), aims at something specific and recognisable, and the
// twist is that the "progress" is the apology, not the answer —
// and the bill covers all three apologies.
const ROAST =
  "My AI assistant apologized for its mistake, corrected the correction, then apologized for the apology — and billed me by the token for all three.";

const OUT = "/output/entry.txt";

function main(): void {
  const line = ROAST.trim();
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only white space");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, line, "utf8");
  console.log(`wrote ${line.length} characters to ${OUT}`);
}

main();
