import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getPublishedArticles } from "@/lib/blog";

function canonicalUrl(path: string): string {
  return path === "/" ? site.url : `${site.url}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: MetadataRoute.Sitemap = ["/", "/about", "/book", "/blog"].map(
    (path) => ({
      url: canonicalUrl(path),
      lastModified,
    }),
  );

  for (const article of getPublishedArticles()) {
    routes.push({
      url: canonicalUrl(`/blog/${article.slug}`),
      lastModified: new Date(article.dateModified),
    });
  }

  return routes;
}
