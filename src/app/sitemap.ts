import type { MetadataRoute } from "next";
import { getOwnArticles } from "@/lib/ownArticles";

export const revalidate = 1800;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.rainbetvip.com";
  const articles = await getOwnArticles();

  return [
    { url: base },
    { url: `${base}/news` },
    { url: `${base}/faq` },
    ...articles.map((a) => ({
      url: `${base}/news/${encodeURIComponent(a.slug || a.id)}`,
      lastModified: a.publishedAt,
    })),
  ];
}
