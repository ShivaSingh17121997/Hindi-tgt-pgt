import type { Metadata } from "next";
import SyllabusView from "@/components/SyllabusView";
import { countsBySubtopic, getBank, isExam } from "@/lib/bank.server";
import { pageOpenGraph } from "@/lib/site";
import { EXAM_INFO, type ExamId } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ exam: string }> }): Promise<Metadata> {
  const { exam } = await params;
  if (!isExam(exam)) return {};
  const e = EXAM_INFO[exam];
  const title = `${e.name} पाठ्यक्रम 2026 (UPESSC, विषय कोड ${e.code}) – खण्डवार विषय`;
  const description = `${e.full} का आधिकारिक 2026 पाठ्यक्रम खण्डवार: हिन्दी साहित्य का इतिहास, गद्य विधाएँ, काव्यशास्त्र, ${exam === "pgt" ? "पत्रकारिता, भाषाविज्ञान" : "बोलियाँ, देवनागरी"}, व्याकरण, संस्कृत भाग और सामान्य ज्ञान, हर विषय के अभ्यास प्रश्नों के साथ।`;
  return { title: { absolute: title }, description, alternates: { canonical: `/${exam}/syllabus` }, openGraph: pageOpenGraph(title, description, `/${exam}/syllabus`) };
}

export default async function SyllabusPage({ params }: { params: Promise<{ exam: string }> }) {
  const exam = (await params).exam as ExamId;
  const { syllabus } = getBank(exam);
  return <SyllabusView exam={exam} title={`${EXAM_INFO[exam].name} पाठ्यक्रम 2026 और प्रश्न कवरेज`} syllabus={syllabus} counts={countsBySubtopic(exam)} />;
}
