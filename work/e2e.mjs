// Browser check of the Hindi app on http://localhost:3100 (dev server must be running).
// node work/e2e.mjs <screenshot-dir>
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire("C:/Users/Microsoft/Desktop/WowFashions2.0/package.json");
const { chromium } = require("playwright");

const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const BASE = "http://localhost:3100";
const bank = new Map();
for (const d of ["hindi", "pyq", "gk"])
  for (const f of fs.readdirSync(`data/questions/${d}`)) for (const q of JSON.parse(fs.readFileSync(`data/questions/${d}/${f}`, "utf8"))) bank.set(q.id, q);
const sets = JSON.parse(fs.readFileSync("data/sets/tgt.json", "utf8"));

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text()));
const shot = (n) => page.screenshot({ path: path.join(OUT, n + ".png"), fullPage: false });
const ok = (c, msg) => console.log((c ? "PASS " : "FAIL ") + msg);

for (const [url, name] of [["/", "home"], ["/tgt", "tgt"], ["/pgt", "pgt"], ["/tgt/syllabus", "syllabus"], ["/tgt/topic-tests", "topic-tests"], ["/up-tgt-hindi-previous-year-paper-2021", "pyq-seo"], ["/tgt/pyq", "pyq-list"]]) {
  const r = await page.goto(BASE + url, { waitUntil: "networkidle" });
  ok(r.status() === 200, `${url} → ${r.status()}`);
  await shot(name);
}

async function runTest(testId, answers, name) {
  await page.goto(`${BASE}/test/${testId}`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /टेस्ट शुरू करें|नए सिरे से शुरू करें/ }).first().click();
  for (const a of answers) {
    await page.getByRole("radio").nth(a).click();
    await page.getByRole("button", { name: "सहेजें और आगे →" }).click();
  }
  await shot(name + "-q");
  await page.getByRole("button", { name: /समाप्त करें|जमा करें/ }).first().click();
  await page.getByRole("dialog").getByRole("button").last().click().catch(async () => {
    await page.locator("button.btn-primary").last().click();
  });
  await page.waitForURL(/\/result\//, { timeout: 20000 });
  await page.waitForLoadState("networkidle");
  await shot(name + "-result");
  return await page.locator("body").innerText();
}

// 1) real 2021 paper: Q1 right, Q2 wrong → +4, no negative → 4 marks
const pyq = sets.find((t) => t.mode === "pyq");
const pq = pyq.sections.flatMap((s) => s.questionIds).map((id) => bank.get(id));
const t1 = await runTest(pyq.id, [pq[0].answer, (pq[1].answer + 1) % 4], "pyq");
ok(/आपके अंक 4 488 में से/.test(t1.replace(/\s+/g, " ")),"PYQ score shows 4 marks (+4, no negative)");
console.log("  pyq result excerpt:", t1.replace(/\s+/g, " ").slice(0, 400));

// 2) short mock: Q1 right, Q2 wrong → +3 −1 = 2
const short = sets.find((t) => t.id === "tgt-short-01");
const sq = short.sections.flatMap((s) => s.questionIds).map((id) => bank.get(id));
const t2 = await runTest(short.id, [sq[0].answer, (sq[1].answer + 1) % 4], "short");
ok(/आपके अंक 2 120 में से/.test(t2.replace(/\s+/g, " ")), "short mock score shows 2 / 120 (+3 −1)");
console.log("  short result excerpt:", t2.replace(/\s+/g, " ").slice(0, 400));

// 3) dropped question label in the 2021 paper (Q52)
await page.goto(`${BASE}/test/${pyq.id}`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /टेस्ट शुरू करें|नए सिरे से शुरू करें/ }).first().click();
await page.getByRole("button", { name: /^Question 52:/ }).first().click();
await page.waitForTimeout(500);
const body = await page.locator("body").innerText();
ok(body.includes("बोर्ड द्वारा निरस्त"), "Q52 shows the board-dropped label");
await shot("pyq-q52");

ok(errors.length === 0, `no page errors (${errors.length})`);
errors.slice(0, 10).forEach((e) => console.log("  " + e));
await browser.close();
