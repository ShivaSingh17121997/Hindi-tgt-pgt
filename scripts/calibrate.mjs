#!/usr/bin/env node
// Builds data/calibration/<exam>.json from the real previous-year questions in the bank (questions with a `pyq` field).
// For each exam it counts only the real questions inside that exam's 2026 syllabus (pyq.inSyllabus2026[exam] and the
// subtopic present in that exam's tree), skipping questions the board dropped.
// Mock papers (Full/Short) blend these real unit shares with the syllabus tier weights (see calibratedWeight in gen-core).
import fs from "node:fs";
import path from "node:path";
import { DATA, EXAMS, loadSyllabus, loadFiles, listQuestionFiles } from "./bank.mjs";

const { syls } = loadSyllabus();
const all = loadFiles(listQuestionFiles()).flatMap((f) => f.questions).filter((q) => q.pyq && !q.dropped);
const MULTI = new Set(["statement", "match", "assertion-reason", "chronology"]);
fs.mkdirSync(path.join(DATA, "calibration"), { recursive: true });

for (const exam of EXAMS) {
  const syl = syls[exam];
  const where = new Map();
  for (const s of syl.subjects) for (const u of s.units) for (const t of u.topics) for (const st of t.subtopics) where.set(st.id, { subject: s.id, unit: u.id });
  const qs = all.filter((q) => q.pyq.inSyllabus2026?.[exam] !== false && where.has(q.subtopic));
  const papers = [...new Set(qs.map((q) => `${q.pyq.exam} (${q.pyq.paper})`))];
  const out = { generatedFrom: papers.map((p) => `${p}, the ${qs.length} scored questions inside the 2026 ${exam.toUpperCase()} syllabus`), questions: qs.length, units: {}, difficulty: {}, multiShare: {}, types: {} };
  for (const s of syl.subjects) {
    const mine = qs.filter((q) => where.get(q.subtopic).subject === s.id);
    if (!mine.length) continue;
    const units = {};
    for (const q of mine) units[where.get(q.subtopic).unit] = (units[where.get(q.subtopic).unit] ?? 0) + 1;
    out.units[s.id] = Object.fromEntries(s.units.map((u) => [u.id, +((units[u.id] ?? 0) / mine.length).toFixed(3)]));
    const d = { 1: 0, 2: 0, 3: 0 };
    for (const q of mine) d[q.difficulty]++;
    out.difficulty[s.id] = { easy: d[1], medium: d[2], hard: d[3], n: mine.length };
    out.multiShare[s.id] = +(mine.filter((q) => MULTI.has(q.type)).length / mine.length).toFixed(3);
    const t = {};
    for (const q of mine) t[q.type] = (t[q.type] ?? 0) + 1;
    out.types[s.id] = Object.fromEntries(Object.entries(t).sort((a, b) => b[1] - a[1]));
  }
  fs.writeFileSync(path.join(DATA, "calibration", `${exam}.json`), JSON.stringify(out, null, 1) + "\n");
  console.log(`${exam}: ${qs.length} real questions → units ${JSON.stringify(out.units)}; difficulty ${JSON.stringify(out.difficulty)}; multi ${JSON.stringify(out.multiShare)}`);
}
