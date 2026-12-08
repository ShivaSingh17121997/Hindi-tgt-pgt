# Question writing guide: UP TGT / PGT हिन्दी mock-test bank

Target exams: **UP TGT हिन्दी (subject code 01)** and **UP PGT/प्रवक्ता हिन्दी (subject code 04)**, UPESSC 2026.
Exam dates: PGT 15–16 Dec 2026, TGT 23–24 Dec 2026.
Each paper has 120 MCQs (30 GK + 90 हिन्दी), +3 for a correct answer and −1 for a wrong one, in 2 hours. The advert says language subjects are printed in that language only, so the Hindi part is entirely in Hindi.

The syllabus trees are `data/syllabus/tgt.json` and `data/syllabus/pgt.json`. Every subtopic has a `desc` that sets its scope; read it.
A subtopic id found in both files is **shared**: its questions serve both exams.
Complete examples are in `docs/example-questions.json`. Read them before writing.

## 1. What the real paper looks like (copy this style)

The real UP TGT 2021 Hindi booklet (TG-02) is entirely in Hindi, options (A)–(D), short options. It is **harder and more fact-heavy than coaching mocks**: it asks about less famous works, not only the textbook five.

Real stems, to imitate (do not reuse these exact questions):

- `'वध-स्थल से छलांग' किस लेखक की कहानी है?` — work → author, often a lesser-known work
- `'चेहरे अनेक' किसकी आत्मकथा है?` — genre-specific work → author
- `निम्नलिखित में से भारतेन्दु हरिश्चन्द्र की रचना नहीं है` — negative: three real works of the author + one by someone else
- `निम्न में से कौन-सा सुमेलित नहीं है?` — four author–work pairs, one wrong
- `निम्नलिखित में महाकाव्य के लक्षणों के विषय में एक कथन असत्य है` — four statements, one false
- `निम्नलिखित कृतियों को उनके प्रकाशनवर्ष के अनुसार आरोही क्रम में व्यक्त करने वाली श्रेणी है` — chronology (options are four orderings)
- `लिपि के विकास का क्रमिक सोपान है` — sequence
- `'प्रज्ञा नवनवोन्मेषशालिनी प्रतिभा मता' किसकी उक्ति है?` — quotation → critic/author
- `'सब कोउ जानत तुम्हें सारे जगत जहान' — इस वाक्य में कौन-सा काव्य-दोष है?` — identify from an example
- `"लीक पर वे चलें जिनके चरण दुर्बल और हारे हैं…" इन पंक्तियों के सृजेता हैं` — line → poet (put the lines in `quote`)
- `'ऊटपटांग' शब्द में समास होता है`, `निम्नलिखित में 'तद्भव' शब्द है`, `सभी स्वर होते हैं`
- `'युष्मद्' शब्द के चतुर्थी विभक्ति एकवचन के रूप हैं` — Sanskrit forms asked in Hindi
- `'पद्मावत' का 'बँगला' अनुवाद किसने किया था?` — fine detail

Mix (measured on the full 2021 paper, `data/calibration/`):
- About **90% direct single-answer one-liners**, including "…नहीं है" negatives.
- Only about **6–10% multi-part** in the real paper; the bank may hold a little more (papers cap them at 12%): `statement` (असत्य/सत्य कथन), `match` (सुमेलित/सूची-1 सूची-2), `chronology` (कालक्रम), rarely `assertion-reason`.
- Difficulty: the real paper is hard — about 20% easy (1), 40% medium (2), 40% hard (3). "Hard" means a less famous work, date or name, never trick wording.

## 2. Language rules

- `quote`, `question`, `options` and `solution`: **Hindi in Devanagari**. No Latin letters (write ई., ई.पू.; English book titles in Devanagari, e.g. 'द मॉडर्न वर्नाक्युलर लिटरेचर ऑफ हिन्दुस्तान'). Western digits are fine for years and numbers.
- Sanskrit-part questions (subtopics `skt-*`, `sanskrit-rachnakar*`): stems are in Hindi as in the real paper; Sanskrit words, forms and sentences stay in Sanskrit.
- Use correct Unicode: nukta where standard (ज़, फ़ only in Urdu/English loanwords if needed), chandrabindu `ँ` vs anusvara `ं`, visarga `ः` (not colon), danda `।`.
- Quote marks: straight `'…'` around titles and quoted words inside the stem.
- Explanations: plain Hindi, short.

## 3. File format

A question file is a JSON **array** saved as `data/questions/hindi/<your-prefix-lowercase>-<n>.json`, e.g. `data/questions/hindi/ka-1.json`.
Keep each file to **40 questions or fewer**.

```jsonc
{
  "id": "HIN-KA-0001",            // HIN-<YOUR PREFIX>-<4 digits>. Never reuse an id.
  "subtopic": "chhayavad",        // must exist in data/syllabus/tgt.json or pgt.json
  "type": "kavi-rachna",          // see section 4
  "difficulty": 2,                // 1 easy, 2 medium, 3 hard
  "quote": "बीती विभावरी जाग री!", // OPTIONAL: a poem line / sūkti / example sentence the question is about (\n between lines). Shown in a box.
  "question": "उपर्युक्त पंक्ति के रचनाकार हैं",   // the stem, without the quote
  "options": ["जयशंकर प्रसाद", "सुमित्रानन्दन पन्त", "महादेवी वर्मा", "सूर्यकान्त त्रिपाठी 'निराला'"],
  "answer": 0,                    // 0-based index of the correct option
  "solution": {
    "concept": "हिन्दी में 1–3 वाक्य: उत्तर किस तथ्य/नियम से तय होता है (रचना, वर्ष, संग्रह का नाम आदि)।",
    "optionNotes": ["सही: …", "…", "…", "…"],   // exactly 4, one per option. The correct one starts with "सही:". Say what each wrong option actually is (e.g. "पन्त — पल्लव, गुंजन के कवि").
    "trap": "छात्र प्रायः कौन-सी भूल करते हैं (optional but valuable)"
  }
}
```

## 4. Question types (`type`)

| Area | type | Meaning |
|---|---|---|
| Literature | `kavi-rachna` | work ↔ author, "…की रचना नहीं है" |
| | `pankti-kavi` | quoted line → poet or work |
| | `sukti-lekhak` | quoted critical statement/definition → critic/author |
| | `kaal-pravritti` | features of a period/movement, which poet belongs where |
| | `naamkaran` | names given to a period and who gave them |
| | `patra` | characters of a novel/story/play/epic |
| | `vidha` | genre of a work (आत्मकथा, संस्मरण, रेखाचित्र…) |
| | `patrika` | periodical: place, year, editor |
| | `itihaskar` | historians of literature and their books |
| | `puraskar`, `upnaam` | awards, pen-names |
| Poetics | `ras`, `chhand`, `alankar`, `kavya-guna`, `kavya-dosh`, `shabdshakti`, `kavya-lakshan` | definitions and identification from an example |
| Language | `boli`, `shabd-srot` (तत्सम/तद्भव/देशज/विदेशी), `dhvani`, `lipi` | |
| Hindi grammar | `ling`, `vachan`, `karak`, `sandhi`, `samas`, `vartani`, `vakya-shuddhi`, `paryayvachi`, `vilom`, `shruti`, `ek-shabd`, `anekarthi`, `muhavara`, `lokokti`, `viram`, `kaal`, `sangya-sarvanam`, `kriya-visheshan`, `upsarg-pratyay` | |
| Sanskrit part | `skt-sandhi`, `skt-samas`, `skt-karak`, `skt-shabdrup`, `skt-dhaturup`, `skt-pratyay`, `skt-anuvad`, `skt-kavi` | |
| Other | `factual`, `concept` | |
| Multi-part formats | `statement`, `match`, `assertion-reason`, `chronology` | ~10–20% of the bank; more in literature-history subtopics, few in grammar |

Formatting multi-part questions:
- `statement`: put the four statements as the four options and ask `…एक कथन असत्य है` / `…सत्य कथन है`.
- `match`: either four pairs as options ("कौन-सा सुमेलित नहीं है?" — the only form the 2021 paper used), or put "सूची-1 … सूची-2 …" in `quote` (items क. ख. ग. घ., one per line) and options as codes like `क-2, ख-1, ग-4, घ-3` (no Latin letters).
- `chronology`: options are four orderings separated by commas, e.g. `साकेत, यशोधरा, भारत-भारती, जयभारत`. Only use when every date is certain.

## 5. Correctness rules (most important)

1. **A wrong key is worse than a missing question.** Solve every question yourself before you write it.
   If you are not fully sure of a fact (a work's author, a year, a first-of-its-kind claim, an editor), **leave the question out**.
2. **"प्रथम" claims are disputed** (first story, first novel, first play, first autobiography). Ask them only in the form the standard textbooks agree on, and name the authority in the stem when needed ("आचार्य रामचन्द्र शुक्ल के अनुसार…"). Mention the dispute in `trap`.
3. **Years:** give a year only when you are sure; in chronology questions make the orderings differ at clearly known points.
4. **Quotations must be verbatim.** Quote only lines you know word for word. A short exact line is better than a long one with a slip.
5. **Exactly one defensible answer.** Distractors must be plausible: works by the same movement or period, the neighbouring alankar (उपमा/उत्प्रेक्षा/रूपक), the near-miss समास (कर्मधारय/बहुव्रीहि). No "उपर्युक्त सभी"/"इनमें से कोई नहीं" unless the design truly needs it.
6. **Grammar:** follow the standard school/competition grammar (कामताप्रसाद गुरु, वासुदेवनन्दन प्रसाद, NCERT). Where books differ (e.g. some समास cases), avoid that item or choose a case every book agrees on.
7. **Spread the answer positions** across A/B/C/D roughly evenly, per file.
8. **Original questions.** Don't copy coaching-site questions or the real previous-year questions. Famous facts are fair game; ask them from your own angle.
9. **No duplicates.** Don't ask the same fact twice, even reworded.
10. **Scope.** Stay inside each subtopic's `desc`; a desc lists examples, not limits — other items of the same kind in that topic are fine.

## 6. Workflow

1. Read your assigned subtopics' `desc` in `data/syllabus/*.json`, this guide, and `docs/example-questions.json`.
2. Write the requested number of questions per subtopic, in files of 40 or fewer, using only your ID prefix.
3. Run `node scripts/validate.mjs <each of your files>` from the project root (`c:\Users\Microsoft\Desktop\htht`). Fix **every ERROR**. Fix WARNs too unless there is a good reason.
4. Re-read every answer key one final time. Delete any question you are not sure about.
5. Report: files written, questions per subtopic, anything you were unsure about and left out.
