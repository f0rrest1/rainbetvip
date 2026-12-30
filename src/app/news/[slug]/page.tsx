import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getOwnArticle } from '@/lib/ownArticles';
import { JsonLd } from '@/components/JsonLd';
import { ORGANIZATION_ID, SITE_NAME, SITE_URL, WEBSITE_ID, articleUrl } from '@/lib/site';
import ArticleView from './ArticleView';

export const revalidate = 1800;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getOwnArticle((await params).slug);
  if (!article) return { title: 'Article not found', robots: { index: false } };

  const url = `/news/${article.slug || article.id}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      siteName: 'RainbetVIP',
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.excerpt },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getOwnArticle((await params).slug);
  if (!article) notFound();

  const url = articleUrl(article);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        '@id': `${url}#article`,
        headline: article.title,
        description: article.excerpt || undefined,
        image: article.imageUrl || undefined,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt ?? article.publishedAt,
        inLanguage: 'en',
        author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
        publisher: { '@id': ORGANIZATION_ID },
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'News', item: `${SITE_URL}/news` },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ArticleView article={article} />
    </>
  );
}
