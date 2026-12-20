import type { Metadata } from "next";
import Link from "next/link";
import { articlePath, formatBlogDate, getPublishedArticles } from "@/lib/blog";
import { JsonLd, breadcrumbListJsonLd } from "@/lib/schema";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Guides",
  description: `Guides on client acquisition and growth systems for high-ticket agencies, coaches, and consultants. From ${site.name}. Pricing on call.`,
  alternates: { canonical: "/blog" },
};

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/blog" },
];

export default function BlogIndexPage() {
  const articles = getPublishedArticles();

  return (
    <section className="border-b border-white/5 px-6 pb-24 pt-40 sm:px-8 md:pb-32">
      <JsonLd data={breadcrumbListJsonLd(BREADCRUMBS)} />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-dim">
          <ol className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-2">
              <Link href="/" className="transition hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
            </li>
            <li>
              <span className="text-ink" aria-current="page">
                Guides
              </span>
            </li>
          </ol>
        </nav>

        <p className="mb-5 mt-8 font-mono text-xs uppercase tracking-[0.28em] text-accent-deep">
          Blog
        </p>
        <h1 className="text-balance font-display text-4xl font-medium leading-[1.08] sm:text-6xl">
          Guides
        </h1>
        <p className="mt-5 max-w-xl text-ink-dim">
          Practical writing on client acquisition for high-ticket agencies,
          coaches, and consultants. Pricing on call.
        </p>

        {articles.length === 0 ? (
          <div className="glass-card mt-14 p-8 text-center sm:p-10">
            <p className="text-ink">No guides published yet.</p>
            <p className="mt-2 text-sm text-ink-dim">
              New articles will appear here as they are released. In the
              meantime, book a call and we will walk through the system for your
              business.
            </p>
            <Link
              href="/book"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ground transition hover:bg-white"
            >
              Book a call
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        ) : (
          <ul className="mt-14 space-y-4">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={articlePath(article.slug)}
                  className="block rounded-xl border border-white/10 bg-ground/50 px-5 py-5 transition hover:border-white/20"
                >
                  <p className="font-medium text-ink">{article.title}</p>
                  <p className="mt-2 text-sm text-ink-dim">
                    {article.description}
                  </p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim/80">
                    Updated {formatBlogDate(article.dateModified)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
