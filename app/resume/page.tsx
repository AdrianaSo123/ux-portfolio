import { TrackLink } from "../../components/analytics/track-link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume | UX Portfolio",
  description: "Download resume and review experience highlights.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume | UX Portfolio",
    description: "Download resume and review experience highlights.",
    url: "/resume",
    images: ["/og-default.svg"]
  }
};

export default function ResumePage() {
  return (
    <div>
      <h1>Resume</h1>
      <p>Download the latest resume PDF.</p>
      <TrackLink
        href="/resume.pdf"
        className="cta primary"
        eventType="resume_download"
        fileVersion="v1.0"
        testId="resume-download"
      >
        Download Resume (PDF)
      </TrackLink>
    </div>
  );
}
