import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CaseStudyOpenEvent } from "../../../components/analytics/case-study-open-event";
import { getCaseStudyBySlug, listCaseStudySlugs } from "../../../lib/content";
import type { Metadata } from "next";

export function generateStaticParams() {
  return listCaseStudySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) {
    return {
      title: "Case Study Not Found | UX Portfolio",
      description: "Requested case study was not found."
    };
  }

  return {
    title: `${study.data.title} | UX Portfolio`,
    description: study.data.impact_summary,
    alternates: { canonical: `/work/${study.data.slug}` },
    openGraph: {
      title: `${study.data.title} | UX Portfolio`,
      description: study.data.impact_summary,
      url: `/work/${study.data.slug}`,
      images: ["/og-default.svg"]
    }
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  return (
    <article>
      <CaseStudyOpenEvent slug={params.slug} />
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{study.content}</ReactMarkdown>
    </article>
  );
}
