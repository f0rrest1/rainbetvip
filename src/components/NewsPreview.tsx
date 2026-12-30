"use client";

import Link from "next/link";
import { memo, type ReactNode } from "react";
import { useNews, type NewsArticle } from "@/hooks/useNews";
import styles from "@/app/home.module.css";

const isOwn = (article: NewsArticle) => Boolean(article.slug) && article.source === 'RainbetVIP';

function ArticleLink({ article, className, children }: { article: NewsArticle; className: string; children: ReactNode }) {
  return isOwn(article) ? (
    <Link href={`/news/${article.slug}`} className={className}>{children}</Link>
  ) : (
    <a href={article.url} target="_blank" rel="noreferrer" className={className}>{children}</a>
  );
}

function ArticleMeta({ article }: { article: NewsArticle }) {
  return (
    <p className={styles.storyMeta}>
      <time dateTime={article.publishedAt}>
        {new Date(article.publishedAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC'
        })}
      </time>
      {!isOwn(article) && <span>{article.source} (opens in a new tab)</span>}
    </p>
  );
}

const NewsPreview = memo(function NewsPreview({ initialArticles }: { initialArticles?: NewsArticle[] }) {
  const { articles, loading } = useNews({
    limit: 3,
    cacheKey: 'news-preview',
    initialArticles,
  });
  const [lead, ...others] = articles;

  return (
    <div className={styles.wrap}>
      <div className={styles.newsHead}>
        <h2 className={styles.heading}>Latest news</h2>
        <Link href="/news" className={styles.textLink}>View all news</Link>
      </div>

      {lead ? (
        <div className={styles.newsGrid}>
          <ArticleLink article={lead} className={styles.lead}>
            <h3>{lead.title}</h3>
            {lead.excerpt && <p>{lead.excerpt}</p>}
            <ArticleMeta article={lead} />
          </ArticleLink>
          {others.length > 0 && (
            <ul className={styles.stories}>
              {others.map((article) => (
                <li key={article.id}>
                  <ArticleLink article={article} className={styles.story}>
                    <h3>{article.title}</h3>
                    <ArticleMeta article={article} />
                  </ArticleLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p className={styles.newsEmpty}>
          {loading ? 'Loading the latest news...' : "The latest articles didn't load. You can still open the news page."}
        </p>
      )}
    </div>
  );
});

export default NewsPreview;
