import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { readMarkdownFile } from "../../lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | UX Portfolio",
  description: "About the designer, process, and AI-enabled UX practice.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | UX Portfolio",
    description: "About the designer, process, and AI-enabled UX practice.",
    url: "/about",
    images: ["/og-default.svg"]
  }
};

export default function AboutPage() {
  const about = readMarkdownFile("content/pages/about.md");
  return <ReactMarkdown remarkPlugins={[remarkGfm]}>{about.content}</ReactMarkdown>;
}
