import type { MetadataRoute } from "next";
import { faqUpdated } from "@/data/faqData";
import { getOwnArticles } from "@/lib/ownArticles";
import { SITE_URL, articleUrl } from "@/lib/site";

export const revalidate = 1800;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = (await getOwnArticles()).map((a) => ({
    url: articleUrl(a),
    lastModified: a.updatedAt ?? a.publishedAt,
  }));
  // The homepage and news page change when an article does
  const newest = articles.map((a) => a.lastModified).sort().at(-1);

  return [
    { url: SITE_URL, lastModified: newest },
    { url: `${SITE_URL}/news`, lastModified: newest },
    { url: `${SITE_URL}/faq`, lastModified: faqUpdated },
    ...articles,
  ];
}
