import { TrackLink } from "../components/analytics/track-link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | UX Portfolio",
  description: "UX portfolio homepage with bold visual direction and measurable project outcomes.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Home | UX Portfolio",
    description: "UX portfolio homepage with bold visual direction and measurable project outcomes.",
    url: "/",
    images: ["/og-default.svg"]
  }
};

export default function HomePage() {
  return (
    <div className="hero-shell">
      <div className="hero-blob" aria-hidden="true" />
      <section className="hero-content" aria-label="Homepage hero">
        <h1 className="hero-title">ux/ui designer</h1>
        <p className="hero-subtitle">
          with a passion for creating thoughtful and visually stunning digital experiences.
        </p>

        <div className="hero-action-row">
          <TrackLink
            href="/work"
            className="hero-circle-cta"
            eventType="view_work_click"
            ctaLocation="home_hero"
            testId="home-view-work"
            ariaLabel="View projects"
          >
            <span aria-hidden="true">↘</span>
          </TrackLink>

          <TrackLink
            href="/work"
            className="hero-text-link"
            eventType="view_work_click"
            ctaLocation="home_hero_text"
          >
            VIEW PROJECTS
          </TrackLink>
        </div>
      </section>

      <section className="hero-support card" aria-label="Core value proposition">
        <h2>Selected Impact</h2>
        <ul>
          <li>+18% activation improvement from onboarding redesign.</li>
          <li>24% faster enterprise workflow completion.</li>
          <li>41% increase in pattern library adoption.</li>
        </ul>
      </section>
      <div className="cta-row">
        <TrackLink
          href="/contact"
          className="cta"
          eventType="contact_click"
          channelType="contact_page"
          testId="home-contact"
        >
          Contact
        </TrackLink>
      </div>
    </div>
  );
}
