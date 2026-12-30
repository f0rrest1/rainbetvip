import { getOwnNews } from '@/lib/unifiedNewsService';
import type { NewsArticle } from '@/hooks/useNews';

/** RainbetVIP's own articles in the shape the news components use, for server rendering. */
export async function getOwnArticles(limit?: number): Promise<NewsArticle[]> {
  const articles = await getOwnNews();

  return articles.slice(0, limit).map((a) => ({
    id: a.id,
    title: a.title,
    slug: a.slug,
    publishedAt: a.publishedAt.toISOString(),
    updatedAt: a.updatedAt?.toISOString(),
    source: 'RainbetVIP',
    url: '#',
    category: 'Custom',
    excerpt: a.excerpt,
    imageUrl: a.imageUrl,
    isPriority: a.isPriority,
    content: a.content,
  }));
}

/** Finds an article by slug, or by ID for older links. */
export async function getOwnArticle(slugOrId: string): Promise<NewsArticle | undefined> {
  const articles = await getOwnArticles();
  return articles.find((a) => a.slug === slugOrId) ?? articles.find((a) => a.id === slugOrId);
}
