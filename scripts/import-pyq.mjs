#!/usr/bin/env node
// Builds data/questions/pyq/tgt-2021.json from
//   data/pyq/tgt-2021-paper.json          merged transcription [{ qno, question, quote?, options[4] }]
//   data/pyq/tgt-2021-key-seriesD.json    official final key { key: { "1": "A", … "52": "F" } }
//   data/pyq/tgt-2021-solutions.json      { "<qno>": { subtopic, type, difficulty, inSyllabus2026: {tgt,pgt}, solution{concept, optionNotes[4], trap?}, boardNote? } }
// The answer always comes from the official key; "F" = dropped by the board (shown, never scored).
import fs from "node:fs";
import path from "node:path";
import { DATA } from "./bank.mjs";

const read = (f) => JSON.parse(fs.readFileSync(path.join(DATA, "pyq", f), "utf8"));
const paper = read("tgt-2021-paper.json");
const { key } = read("tgt-2021-key-seriesD.json");
const sols = read("tgt-2021-solutions.json");

const out = [];
const problems = [];
for (const p of paper) {
  const k = key[p.qno];
  const s = sols[p.qno];
  if (!k) problems.push(`Q${p.qno}: no key`);
  if (!s) { problems.push(`Q${p.qno}: no solution entry`); continue; }
  const dropped = k === "F";
  out.push({
    id: `HIN-P21-${String(p.qno).padStart(4, "0")}`,
    subtopic: s.subtopic,
    type: s.type,
    difficulty: s.difficulty,
    ...(p.quote ? { quote: p.quote } : {}),
    question: p.question,
    options: p.options,
    answer: dropped ? 0 : "ABCD".indexOf(k),
    ...(dropped ? { dropped: true } : {}),
    ...(s.boardNote ? { boardNote: s.boardNote } : {}),
    pyq: { exam: "UP TGT 2021 हिन्दी", paper: "TG-02 सीरीज़ D", qno: p.qno, inSyllabus2026: s.inSyllabus2026 ?? { tgt: true, pgt: true } },
    solution: s.solution,
  });
}
if (problems.length) console.log(problems.join("\n"));
fs.mkdirSync(path.join(DATA, "questions", "pyq"), { recursive: true });
fs.writeFileSync(path.join(DATA, "questions", "pyq", "tgt-2021.json"), JSON.stringify(out, null, 1) + "\n");
console.log(`wrote ${out.length} questions (${out.filter((q) => q.dropped).length} dropped)`);
