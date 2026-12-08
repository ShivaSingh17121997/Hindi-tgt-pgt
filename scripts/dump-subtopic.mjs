#!/usr/bin/env node
// Prints every existing question (bank + real paper) in the given subtopics, one line each, so a writer can avoid
// asking a fact again:   node scripts/dump-subtopic.mjs adikal bhakti-sant > work/existing-kd.txt
import { loadFiles, listQuestionFiles } from "./bank.mjs";

const want = new Set(process.argv.slice(2));
if (!want.size) { console.log("usage: dump-subtopic.mjs <subtopic> [...]"); process.exit(1); }
const qs = loadFiles(listQuestionFiles()).flatMap((f) => f.questions).filter((q) => want.has(q.subtopic));
for (const st of want) {
  const mine = qs.filter((q) => q.subtopic === st);
  console.log(`\n## ${st} (${mine.length})`);
  for (const q of mine) {
    const ans = q.options?.[q.answer] ?? "";
    console.log(`${q.id} | ${(q.quote ? q.quote.replace(/\n/g, " / ") + " — " : "") + q.question} | उत्तर: ${ans} | विकल्प: ${q.options.join(" ; ")}`);
  }
}
