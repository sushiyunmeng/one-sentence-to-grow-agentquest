// One Sentence to Grow AgentQuest
// Writes the one-sentence idea to /output/entry.txt (UTF-8, 1-240 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sentence = "Turn every 7-day check-in streak into a shareable Passport stamp that unlocks a limited-edition badge variant, so keeping the streak becomes the fastest way to mint the next badge.";
const outDir = join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
console.log(sentence);
