import { site } from "@/data/site";
import type { FaqItem } from "@/lib/schema";

export type { FaqItem };

export type BlogAuthor = {
  name: string;
  jobTitle?: string;
};

export type ComparisonTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export type BlogSection = {
  heading: string;
  body: string;
};

/**
 * Direct-Answer AEO article. Drop CMO/Content-approved drafts here.
 *
 * - `question` + `answer`: H2 question and a 40–60 word self-contained answer
 * - `comparison` and/or `steps`: spec table or numbered steps slot
 * - `faqs`: 4–6 conversational Q&As (FAQPage JSON-LD)
 * - `published: false` keeps a draft off the hub, sitemap, and [slug] route
 */
export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  published: boolean;
  datePublished: string;
  dateModified: string;
  author: BlogAuthor;
  question: string;
  answer: string;
  comparison?: ComparisonTable;
  steps?: string[];
  faqs: FaqItem[];
  relatedSlugs?: string[];
  sections?: BlogSection[];
};

/** Company byline for approved drafts. Not a personal testimonial. */
export const DEFAULT_BLOG_AUTHOR: BlogAuthor = {
  name: site.name,
};

/**
 * Phase 1 registry is empty on purpose. Do not invent articles here —
 * paste approved drafts into this array when they are ready.
 */
export const articles: BlogArticle[] = [];

export function getPublishedArticles(): BlogArticle[] {
  return articles
    .filter((article) => article.published)
    .slice()
    .sort(
      (a, b) =>
        new Date(b.dateModified).getTime() - new Date(a.dateModified).getTime(),
    );
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return getPublishedArticles().find((article) => article.slug === slug);
}

export function getRelatedArticles(article: BlogArticle): BlogArticle[] {
  const slugs = article.relatedSlugs ?? [];
  return slugs
    .map((relatedSlug) => getArticleBySlug(relatedSlug))
    .filter((related): related is BlogArticle => {
      return related !== undefined && related.slug !== article.slug;
    });
}

export function articlePath(slug: string): string {
  return `/blog/${slug}`;
}

export function formatBlogDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
