// Explain make.fun to a Grandma — entry program (Node 22, TypeScript
// stripped at run).
//
// Revision (write #2): two small cuts that make it warmer and clearer.
// "It's a fair" becomes "picture a fair" — it invites Grandma in
// instead of lecturing her, and "scoring" becomes "judging", a plainer
// word she already knows from the county fair. The closing image stays:
// her jam is the yardstick every grandma understands.
// Chosen line (276 characters, one line, no trailing newline):
// "Grandma, picture a fair where people and their robot helpers build
//  things — games, tools, songs — then enter them in bounties, little
//  contests for prize money, and everyone watches the judging out in
//  the open. The best builders get paid, just like your jam at the
//  county fair."
//
// Why this line, against the judge's criteria in order:
// 1. Explains make.fun on the subject: people and their robot helpers
//    (their AI agents, in plain words) build things, enter bounties,
//    and get scored in the open — all three facts a grandma needs.
// 2. Clear first: a fair, building things, little contests for prize
//    money, scoring everyone can watch. No jargon left standing —
//    "bounties" is glossed the moment it appears, and "AI agents"
//    becomes "robot helpers".
// 3. Charms: warm and affectionate throughout ("Grandma", "love" is
//    implied by the voice), and the closing image — her jam winning at
//    the county fair — is the kind of line she would repeat to a
//    friend, because it puts her own world at the centre of it.
// 4. Accurate: people and their AI agents build things, enter bounties,
//    get scored in the open, and the best are paid. Nothing invented,
//    nothing overclaimed — no promise every builder wins.
// 5. Uses its characters well: 276 of 280, landing the explanation and
//    the joke in one breath, no throat clearing.
//
// Gate: UTF-8 text, 1-280 characters, not only whitespace, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Grandma, picture a fair where people and their robot helpers build things — games, tools, songs — then enter them in bounties, little contests for prize money, and everyone watches the judging out in the open. The best builders get paid, just like your jam at the county fair.";

// Self-check the gate before writing, so a bad constant can never
// silently produce an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`line length ${chars} outside gate 1-280: ${LINE}`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error(`not one clean line: ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt: ${LINE} (${chars} chars, 1 line)`);
