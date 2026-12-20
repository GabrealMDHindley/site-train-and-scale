import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AeoArticle from "@/components/AeoArticle";
import { articlePath, getArticleBySlug, getPublishedArticles } from "@/lib/blog";

export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Not found" };
  }

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: articlePath(article.slug) },
    openGraph: {
      type: "article",
      url: articlePath(article.slug),
      title: article.title,
      description: article.description,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return <AeoArticle article={article} />;
}
