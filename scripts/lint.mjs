// Checks every SKILL.md in a folder.
//   node scripts/lint.mjs               checks skills/
//   node scripts/lint.mjs test-skills   checks the skills that are broken on purpose

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? "skills";

// Turns the block between the --- lines into an object:
// { name: "riddle-me", description: "Socratic coding tutor..." }
function readFrontmatter(text) {
  const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  const fields = {};
  for (const line of block.split(/\r?\n/)) {
    const match = line.match(/^([\w-]+):\s*(.*)$/);
    if (!match) continue;
    const [, key, value] = match;
    fields[key] = value.startsWith('"') ? JSON.parse(value) : value.trim();
  }
  return fields;
}

function checkSkill(folder, fields) {
  if (!fields.description || !fields.name){
    console.log(folder + ' is broken because name or description is empty.')
    process.exitCode = 1
  }
}

for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const text = readFileSync(join(root, entry.name, "SKILL.md"), "utf8");
  console.log(`checking ${entry.name}`);
  checkSkill(entry.name, readFrontmatter(text));
}
