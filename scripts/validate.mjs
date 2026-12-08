#!/usr/bin/env node
// Validates the question bank (Hindi TGT/PGT + GK).
//   node scripts/validate.mjs                       -> all files + coverage report per exam
//   node scripts/validate.mjs data/questions/hindi/x.json  -> just these files (still checks global ID uniqueness)
//   --detail  per-subtopic coverage   --quiet  no coverage
// Exit code 1 if any ERROR.
import fs from "node:fs";
import path from "node:path";
import { DATA, EXAMS, ROOT, loadSyllabus, listQuestionFiles, loadFiles } from "./bank.mjs";

export const HIN_TYPES = new Set([
  // literature
  "kavi-rachna", "pankti-kavi", "sukti-lekhak", "kaal-pravritti", "naamkaran", "patra", "vidha", "patrika", "itihaskar", "puraskar", "upnaam",
  // poetics
  "ras", "chhand", "alankar", "kavya-guna", "kavya-dosh", "shabdshakti", "kavya-lakshan",
  // language
  "boli", "shabd-srot", "dhvani", "lipi",
  // Hindi grammar
  "ling", "vachan", "karak", "sandhi", "samas", "vartani", "vakya-shuddhi", "paryayvachi", "vilom", "shruti", "ek-shabd", "anekarthi",
  "muhavara", "lokokti", "viram", "kaal", "sangya-sarvanam", "kriya-visheshan", "upsarg-pratyay",
  // Sanskrit part
  "skt-sandhi", "skt-samas", "skt-karak", "skt-shabdrup", "skt-dhaturup", "skt-pratyay", "skt-anuvad", "skt-kavi",
  // generic + multi-part formats
  "factual", "concept", "statement", "match", "assertion-reason", "chronology",
]);
const GK_TYPES = new Set(["concept", "statement", "assertion-reason", "match", "application", "exception", "factual", "chronology", "numerical"]);
const MULTI = new Set(["statement", "match", "assertion-reason", "chronology"]);

const args = process.argv.slice(2);
const quiet = args.includes("--quiet");
const targets = args.filter((a) => !a.startsWith("--")).map((a) => path.resolve(a));

const { syls, subtopics, dupes } = loadSyllabus();
const errors = [];
const warnings = [];
for (const d of dupes) errors.push(`syllabus: duplicate subtopic id ${d}`);

let all;
try {
  all = loadFiles(listQuestionFiles());
} catch (e) {
  console.error("ERROR " + e.message);
  process.exit(1);
}
const checkSet = targets.length ? new Set(targets) : null;

const LATIN = /[A-Za-z]/;
const DEV = /[ऀ-ॿ]/g;
/** Normalise Devanagari for duplicate checks: NFC, drop danda/punctuation/quotes, collapse spaces. */
const normDev = (s) => String(s).normalize("NFC").replace(/[।॥|'"‘’“”?!,.;:()\-–—\s]+/g, " ").trim();

const seenIds = new Map();
const seenText = new Map();
const tokenSets = [];

for (const { file, questions } of all) {
  const rel = path.relative(ROOT, file);
  const report = !checkSet || checkSet.has(file);
  const E = (id, msg) => report && errors.push(`${rel} [${id}] ${msg}`);
  const W = (id, msg) => report && warnings.push(`${rel} [${id}] ${msg}`);
  const answerPos = [0, 0, 0, 0];

  questions.forEach((q, i) => {
    const id = q?.id ?? `#${i}`;
    if (typeof q.id !== "string" || !/^(HIN|GS)-[A-Z0-9]+-\d{3,4}$/.test(q.id)) E(id, "id must look like HIN-KA-0001 (Hindi) or GS-XX-0001 (GK)");
    if (seenIds.has(q.id)) E(id, `duplicate id (also in ${seenIds.get(q.id)})`);
    seenIds.set(q.id, rel);

    const st = subtopics.get(q.subtopic);
    if (!st) E(id, `unknown subtopic "${q.subtopic}"`);
    const skt = st?.subject === "hindi";
    const prefix = { hindi: "HIN", gk: "GS" }[st?.subject];
    if (st && !q.id?.startsWith(prefix + "-")) E(id, `id prefix should be ${prefix} for subject ${st.subject}`);

    const types = skt ? HIN_TYPES : GK_TYPES;
    if (!types.has(q.type)) E(id, `type "${q.type}" not allowed; use one of: ${[...types].join(", ")}`);
    if (![1, 2, 3].includes(q.difficulty)) E(id, "difficulty must be 1, 2 or 3");
    if (typeof q.question !== "string" || q.question.trim().length < 6) E(id, "question text missing/too short");

    if (!Array.isArray(q.options) || q.options.length !== 4) E(id, "options must be an array of exactly 4");
    else {
      if (q.options.some((o) => typeof o !== "string" || !o.trim())) E(id, "empty option");
      const n = q.options.map((o) => (skt ? normDev(o) : String(o).toLowerCase().replace(/\s+/g, " ").trim()));
      if (new Set(n).size !== 4) E(id, "duplicate options");
    }
    if (![0, 1, 2, 3].includes(q.answer)) E(id, "answer must be 0..3");
    else answerPos[q.answer]++;

    if (skt) {
      const shown = [q.quote ?? "", q.question, ...(Array.isArray(q.options) ? q.options : [])].join(" ");
      if (!q.pyq && LATIN.test(shown)) W(id, "Hindi questions: avoid Latin letters in quote/question/options (the real paper is all Devanagari)");
      if (q.quote !== undefined && (typeof q.quote !== "string" || q.quote.trim().length < 4)) E(id, "quote must be a non-empty string");
      if (q.type === "assertion-reason" && !/कथन|अभिकथन|\(A\)|कारण/.test(q.question)) E(id, "assertion-reason must state कथन (A) and कारण (R)");
      if (q.type === "match" && !/सुमेलित|सुमेल|मिलान|सूची/.test(q.question)) W(id, "match questions should say सुमेलित/सूची");
    } else if (st?.subject === "gk") {
      if (q.hi !== undefined) {
        const h = q.hi;
        if (typeof h.question !== "string" || !h.question.trim()) E(id, "hi.question must be a non-empty string");
        if (!Array.isArray(h.options) || h.options.length !== 4 || h.options.some((o) => typeof o !== "string" || !o.trim())) E(id, "hi.options must be 4 non-empty strings, same order as options");
        if (h.optionNotes !== undefined && (!Array.isArray(h.optionNotes) || h.optionNotes.length !== 4)) E(id, "hi.optionNotes must be 4 strings");
        if (h.question && (h.question.match(DEV) ?? []).length < h.question.replace(/[\s\d\W]/g, "").length * 0.5) W(id, "hi.question does not look like Hindi");
      }
      if (!(typeof q.source === "string" && q.source.trim())) E(id, "GK questions need a source");
      if (q.subtopic === "current-affairs" && !/^\d{4}-\d{2}$/.test(q.asOf ?? "")) E(id, "current-affairs questions need asOf: 'YYYY-MM'");
    }

    const sol = q.solution;
    if (!sol || typeof sol.concept !== "string" || sol.concept.trim().length < 15) E(id, "solution.concept missing/too short");
    if (!Array.isArray(sol?.optionNotes) || sol.optionNotes.length !== 4 || sol.optionNotes.some((s) => typeof s !== "string" || !s.trim()))
      E(id, "solution.optionNotes must be 4 non-empty strings (one per option)");
    else if (skt && !q.dropped && !/^(सही|Correct)/.test(sol.optionNotes[q.answer] ?? "")) W(id, "the correct option's note should start with 'सही'");
    if (skt && sol?.concept) {
      const dev = (sol.concept.match(DEV) ?? []).length;
      if (dev < sol.concept.replace(/\s/g, "").length * 0.6) W(id, "solution should be written in Hindi (Devanagari)");
    }
    for (const k of ["anvaya", "arth", "trap"]) if (sol?.[k] !== undefined && typeof sol[k] !== "string") E(id, `solution.${k} must be a string`);

    // duplicates: exact (normalised) text incl. quote, then token overlap
    // Hindi papers reuse generic stems ("कौन-सा सुमेलित नहीं है?"), so options are part of a question's identity
    const full = normDev((q.quote ?? "") + " " + q.question + " " + (Array.isArray(q.options) ? [...q.options].sort().join(" ") : ""));
    if (seenText.has(full)) E(id, `same question text as ${seenText.get(full)}`);
    seenText.set(full, q.id);
    const toks = new Set(full.split(" ").filter((w) => w.length > 2));
    if (toks.size >= 6) {
      for (const [oid, ot] of tokenSets) {
        let inter = 0;
        for (const w of toks) if (ot.has(w)) inter++;
        const j = inter / (toks.size + ot.size - inter);
        if (j > 0.85) { W(id, `near-duplicate of ${oid} (similarity ${j.toFixed(2)})`); break; }
      }
      tokenSets.push([q.id, toks]);
    }
  });

  const total = answerPos.reduce((a, b) => a + b, 0);
  if (report && total >= 20) {
    const max = Math.max(...answerPos);
    if (max / total > 0.4) warnings.push(`${rel} answer key unbalanced: A/B/C/D = ${answerPos.join("/")}`);
  }
}

// Coverage per exam (a shared subtopic counts for both)
const counts = new Map();
for (const { questions } of all) for (const q of questions) if (!q.disabled) counts.set(q.subtopic, (counts.get(q.subtopic) ?? 0) + 1);

if (!quiet && !checkSet) {
  for (const exam of EXAMS) {
    const syl = syls[exam];
    console.log(`\n=== ${syl.exam} ===`);
    for (const s of syl.subjects) {
      let sh = 0, stg = 0;
      const lines = [];
      for (const u of s.units) for (const t of u.topics) for (const st of t.subtopics) {
        const have = counts.get(st.id) ?? 0, target = s.tierTargets[st.tier];
        sh += Math.min(have, target); stg += target;
        lines.push(`  ${have >= target ? "✓" : have === 0 ? "·" : "~"} ${st.id.padEnd(30)} ${String(have).padStart(3)} / ${target}  (${st.tier})`);
      }
      console.log(`${s.name}: ${sh} / ${stg} (capped at target)`);
      if (args.includes("--detail") && s.id === "hindi") console.log(lines.join("\n"));
    }
  }
}

for (const w of warnings) console.log("WARN  " + w);
for (const e of errors) console.log("ERROR " + e);
console.log(`\n${seenIds.size} questions checked — ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
