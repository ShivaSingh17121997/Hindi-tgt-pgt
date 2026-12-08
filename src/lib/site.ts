/**
 * Public site identity used for SEO (metadata, sitemap, robots, structured data).
 * Set NEXT_PUBLIC_SITE_URL to the real domain when deploying; search engines need absolute URLs.
 */
import type { ExamId } from "./types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100").replace(/\/+$/, "");

export const SITE_NAME = "हिन्दी TGT–PGT अभ्यास";

export const SITE_TITLE = "UP TGT / PGT हिन्दी मॉक टेस्ट 2026 – फ्री प्रैक्टिस सेट, टॉपिक टेस्ट, पिछले वर्ष के प्रश्नपत्र";

export const SITE_DESCRIPTION =
  "UPESSC 2026 TGT और PGT हिन्दी के लिए मुफ़्त मॉक टेस्ट: 120 प्रश्न (90 हिन्दी + 30 सामान्य ज्ञान), +3/−1 अंकन, साहित्य का इतिहास, काव्यशास्त्र और व्याकरण के टॉपिक टेस्ट, और TGT 2021 का असली प्रश्नपत्र आधिकारिक उत्तरमाला के साथ। हर प्रश्न का हिन्दी में हल।";

export const SITE_KEYWORDS = [
  "UP TGT Hindi mock test",
  "UP PGT Hindi mock test",
  "UP TGT Hindi previous year paper",
  "UP PGT Hindi syllabus 2026",
  "TGT Hindi practice set",
  "यूपी टीजीटी हिन्दी मॉक टेस्ट",
  "यूपी पीजीटी हिन्दी प्रैक्टिस सेट",
  "हिन्दी प्रवक्ता मॉक टेस्ट",
  "UPESSC Hindi",
];

/** Page path of the public 2021 TGT Hindi paper. */
export const PYQ_PAGE = "/up-tgt-hindi-previous-year-paper-2021";

/** Search-friendly page title for a fixed test. */
export function testSeoTitle(t: { id: string; mode: string; title: string; exam?: ExamId }): string {
  const n = Number(t.id.match(/(\d+)$/)?.[1] ?? "");
  const ex = t.exam === "pgt" ? "UP PGT हिन्दी" : "UP TGT हिन्दी";
  switch (t.mode) {
    case "full":
      return `${ex} प्रैक्टिस सेट ${n} – फुल मॉक टेस्ट (120 प्रश्न)`;
    case "short":
      return `${ex} शॉर्ट प्रैक्टिस सेट ${n} (40 प्रश्न)`;
    case "sectional":
      return `${ex} सेक्शनल टेस्ट ${n} (90 हिन्दी प्रश्न)`;
    case "pyq":
      return `${t.title} – ऑनलाइन टेस्ट, आधिकारिक उत्तरमाला`;
    default:
      return `${t.title} – ${ex} टॉपिक टेस्ट`;
  }
}

/**
 * Full Open Graph block for a page. Next.js replaces (does not merge) a parent's `openGraph`,
 * so every page that sets one must carry all the fields.
 */
export function pageOpenGraph(title: string, description: string, url: string, type: "website" | "article" = "website") {
  return { type, siteName: SITE_NAME, locale: "hi_IN", title, description, url, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] };
}
