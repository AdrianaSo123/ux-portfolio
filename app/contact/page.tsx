import { TrackLink } from "../../components/analytics/track-link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | UX Portfolio",
  description: "Contact options for UX portfolio opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | UX Portfolio",
    description: "Contact options for UX portfolio opportunities.",
    url: "/contact",
    images: ["/og-default.svg"]
  }
};

export default function ContactPage() {
  return (
    <div>
      <h1>Contact</h1>
      <p>Reach out directly using one of the channels below.</p>
      <div className="cta-row">
        <TrackLink
          href="mailto:hello@example.com"
          className="cta primary"
          eventType="contact_click"
          channelType="email"
          testId="contact-email"
        >
          Email
        </TrackLink>
        <TrackLink
          href="https://www.linkedin.com/in/example"
          className="cta"
          eventType="contact_click"
          channelType="linkedin"
          testId="contact-linkedin"
        >
          LinkedIn
        </TrackLink>
      </div>
    </div>
  );
}
