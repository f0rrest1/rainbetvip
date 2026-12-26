import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getOwnArticle } from '@/lib/ownArticles';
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
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.excerpt },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getOwnArticle((await params).slug);
  if (!article) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: { '@type': 'Organization', name: 'RainbetVIP', url: 'https://www.rainbetvip.com' },
    mainEntityOfPage: `https://www.rainbetvip.com/news/${article.slug || article.id}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ArticleView article={article} />
    </>
  );
}
