#!/usr/bin/env node
// Marks hand-reviewed questions in data/verification.json after a disagreement was resolved in favour of the key.
//   node scripts/mark-reviewed.mjs <id> "<note>" [<id> "<note>" ...]
import fs from "node:fs";
import path from "node:path";
import { DATA } from "./bank.mjs";
const f = path.join(DATA, "verification.json");
const status = JSON.parse(fs.readFileSync(f, "utf8"));
const a = process.argv.slice(2);
for (let i = 0; i < a.length; i += 2) {
  status[a[i]] = { status: "reviewed", note: a[i + 1] ?? "", at: new Date().toISOString().slice(0, 10) };
  console.log("reviewed", a[i]);
}
fs.writeFileSync(f, JSON.stringify(status, null, 1) + "\n");
