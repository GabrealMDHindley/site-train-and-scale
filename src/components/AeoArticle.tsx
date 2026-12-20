import Link from "next/link";
import {
  articlePath,
  formatBlogDate,
  getRelatedArticles,
  type BlogArticle,
} from "@/lib/blog";
import {
  JsonLd,
  articleJsonLd,
  breadcrumbListJsonLd,
  faqPageJsonLd,
} from "@/lib/schema";

function Breadcrumb({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink-dim">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {last ? (
                <span className="text-ink" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="transition hover:text-ink">
                  {item.name}
                </Link>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function AeoArticle({ article }: { article: BlogArticle }) {
  const path = articlePath(article.slug);
  const related = getRelatedArticles(article);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog" },
    { name: article.title, path },
  ];

  return (
    <article className="border-b border-white/5 px-6 pb-24 pt-40 sm:px-8 md:pb-32">
      <JsonLd data={breadcrumbListJsonLd(breadcrumbs)} />
      <JsonLd
        data={articleJsonLd({
          headline: article.title,
          description: article.description,
          path,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          authorName: article.author.name,
        })}
      />
      {article.faqs.length > 0 && <JsonLd data={faqPageJsonLd(article.faqs)} />}

      <div className="mx-auto max-w-3xl">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Guides", href: "/blog" },
            { name: article.title, href: path },
          ]}
        />

        <header className="mt-8">
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim">
            {article.author.name}
            {article.author.jobTitle ? ` · ${article.author.jobTitle}` : ""}
            {" · "}
            Last updated {formatBlogDate(article.dateModified)}
          </p>
        </header>

        <section className="mt-12" aria-labelledby="direct-answer-heading">
          <h2
            id="direct-answer-heading"
            className="font-display text-2xl font-medium sm:text-3xl"
          >
            {article.question}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink">{article.answer}</p>

          {article.comparison && (
            <div className="mt-8 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
                {article.comparison.caption && (
                  <caption className="px-4 py-3 text-left text-ink-dim">
                    {article.comparison.caption}
                  </caption>
                )}
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    {article.comparison.headers.map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="px-4 py-3 font-medium text-ink"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {article.comparison.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-b border-white/5 last:border-0">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="px-4 py-3 text-ink-dim">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {article.steps && article.steps.length > 0 && (
            <ol className="mt-8 list-decimal space-y-3 pl-5 text-ink-dim">
              {article.steps.map((step, index) => (
                <li key={index} className="pl-1 leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          )}
        </section>

        {article.sections?.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="font-display text-2xl font-medium sm:text-3xl">
              {section.heading}
            </h2>
            <p className="mt-4 leading-relaxed text-ink-dim">{section.body}</p>
          </section>
        ))}

        {article.faqs.length > 0 && (
          <section className="mt-16" aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="font-display text-2xl font-medium sm:text-3xl"
            >
              Questions people ask
            </h2>
            <dl className="mt-8 space-y-8">
              {article.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt>
                    <h3 className="text-base font-medium text-ink">
                      {faq.question}
                    </h3>
                  </dt>
                  <dd className="mt-2 leading-relaxed text-ink-dim">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16" aria-labelledby="related-heading">
            <h2
              id="related-heading"
              className="font-display text-2xl font-medium sm:text-3xl"
            >
              Related guides
            </h2>
            <ul className="mt-6 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={articlePath(item.slug)}
                    className="text-accent underline-offset-4 transition hover:text-white hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <aside className="glass-card mt-16 p-7 sm:p-9">
          <h2 className="font-display text-2xl font-medium">
            Talk through this on a call
          </h2>
          <p className="mt-3 text-ink-dim">
            Book a working session and we will map the client-acquisition system
            to your offer. Pricing on call.
          </p>
          <Link
            href="/book"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ground transition hover:bg-white"
          >
            Book a call
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </aside>
      </div>
    </article>
  );
}
