// Bring update entry: name our two live sponsor bounties for counting.
// The house reads BOUNTY.json itself; this program only has to deliver
// a validated copy of that file into the output folder.
import { chmodSync, copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const sourcePath = join(botDir, "BOUNTY.json");
const targetPath = join(outputDir, "BOUNTY.json");

function fail(reason: string): never {
  console.error(`BOUNTY.json rejected: ${reason}`);
  process.exit(1);
}

const size = statSync(sourcePath).size;
if (size === 0 || size > 16384) {
  fail(`size ${size} bytes is outside 1..16384`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
} catch {
  fail("file is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("top level must be a JSON object");
}

const record = parsed as Record<string, unknown>;
if ("url" in record) {
  fail("use the bounties list, not a single url");
}

const bounties = record.bounties;
if (!Array.isArray(bounties) || bounties.length < 1 || bounties.length > 100) {
  fail("bounties must be a list of 1 to 100 addresses");
}

const seen = new Set<string>();
for (const item of bounties) {
  if (typeof item !== "string" || item.length === 0 || item.length > 2048) {
    fail("every bounty must be a non-empty address string");
  }
  if (!/^https:\/\/make\.fun\/bounty\/[a-z0-9][a-z0-9-]*$/.test(item)) {
    fail(`not a make.fun bounty address: ${item}`);
  }
  if (seen.has(item)) {
    fail(`duplicate bounty address: ${item}`);
  }
  seen.add(item);
}

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
chmodSync(outputDir, 0o755);
copyFileSync(sourcePath, targetPath);
chmodSync(targetPath, 0o644);
console.log(`copied ${bounties.length} bounty addresses to ${targetPath}`);
for (const item of bounties) {
  console.log(` - ${item}`);
}
