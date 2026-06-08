import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 | UX Portfolio",
  description: "Requested page was not found.",
  alternates: { canonical: "/404" },
  openGraph: {
    title: "404 | UX Portfolio",
    description: "Requested page was not found.",
    url: "/404",
    images: ["/og-default.svg"]
  }
};

export default function NotFound() {
  return (
    <div>
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      <p>
        <Link href="/">Go to Home</Link> | <Link href="/work">Go to Work</Link>
      </p>
    </div>
  );
}
