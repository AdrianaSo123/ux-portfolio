import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type CaseStudyMeta = {
  slug: string;
  title: string;
  role: string;
  timeline: string;
  domain: string;
  impact_summary: string;
  ai_usage_summary: string;
};

export type ParsedContent<T = Record<string, unknown>> = {
  data: T;
  content: string;
};

const ROOT = process.cwd();

function readRaw(relativePath: string): string {
  const filePath = path.join(ROOT, relativePath);
  return fs.readFileSync(filePath, "utf-8");
}

export function readMarkdownFile(relativePath: string): ParsedContent {
  const raw = readRaw(relativePath);
  const parsed = matter(raw);
  return {
    data: parsed.data,
    content: parsed.content
  };
}

export function listCaseStudySlugs(): string[] {
  const dir = path.join(ROOT, "content/case-studies");
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const fileSlug = file.replace(/\.mdx$/, "");
      const parsed = readMarkdownFile(`content/case-studies/${file}`);
      const data = parsed.data as Partial<CaseStudyMeta>;
      return data.slug ?? fileSlug;
    })
    .sort();
}

export function getCaseStudyBySlug(slug: string): ParsedContent<CaseStudyMeta> | null {
  const dir = path.join(ROOT, "content/case-studies");
  const files = fs.readdirSync(dir).filter((file) => file.endsWith(".mdx"));

  for (const file of files) {
    const fileSlug = file.replace(/\.mdx$/, "");
    const relativePath = `content/case-studies/${file}`;
    const parsed = readMarkdownFile(relativePath);
    const data = parsed.data as Partial<CaseStudyMeta>;
    const routeSlug = data.slug ?? fileSlug;

    if (routeSlug === slug || fileSlug === slug) {
      return parsed as ParsedContent<CaseStudyMeta>;
    }
  }

  return null;
}

export function getAllCaseStudies(): Array<ParsedContent<CaseStudyMeta>> {
  return listCaseStudySlugs()
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((item): item is ParsedContent<CaseStudyMeta> => item !== null);
}
