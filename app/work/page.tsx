import Link from "next/link";
import { getAllCaseStudies } from "../../lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work | UX Portfolio",
  description: "Case studies covering UX strategy, interaction design, and measurable impact.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work | UX Portfolio",
    description: "Case studies covering UX strategy, interaction design, and measurable impact.",
    url: "/work",
    images: ["/og-default.svg"]
  }
};

export default function WorkPage() {
  const studies = getAllCaseStudies();

  return (
    <div>
      <h1>Work</h1>
      <p>Case studies are ordered for fast scanning across impact, role, and delivery timeline.</p>
      {studies.map((study) => (
        <article className="card" key={study.data.slug}>
          <h2>
            <Link href={`/work/${study.data.slug}`}>{study.data.title}</Link>
          </h2>
          <p>
            <strong>Role:</strong> {study.data.role} | <strong>Timeline:</strong> {study.data.timeline}
          </p>
          <p>
            <strong>Domain:</strong> {study.data.domain}
          </p>
          <p>{study.data.impact_summary}</p>
          <p>
            <Link href={`/work/${study.data.slug}`} data-testid={`work-read-${study.data.slug}`}>
              Read case study
            </Link>
          </p>
        </article>
      ))}
    </div>
  );
}
