import { promises as fs } from 'fs';
import path from 'path';

// Articles stored in the repository as content/news/<slug>.md.
// See content/news/README.md for the format.

export interface FileArticle {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: Date;
  updatedAt?: Date;
  isPriority: boolean;
  content: string;
}

const NEWS_DIR = path.join(process.cwd(), 'content', 'news');
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseArticle(slug: string, raw: string): FileArticle | null {
  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return null;

  const meta: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon > 0) {
      meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim().replace(/^"(.*)"$/, '$1');
    }
  }

  const publishedAt = new Date(meta.date);
  const updatedAt = meta.updated ? new Date(meta.updated) : undefined;
  const content = match[2].trim();
  if (!meta.title || !content || Number.isNaN(publishedAt.getTime())) return null;

  return {
    slug,
    title: meta.title,
    excerpt: meta.excerpt || '',
    author: meta.author || 'RainbetVIP',
    publishedAt,
    updatedAt: updatedAt && !Number.isNaN(updatedAt.getTime()) ? updatedAt : undefined,
    isPriority: meta.featured === 'true',
    content,
  };
}

export async function getFileArticles(): Promise<FileArticle[]> {
  let names: string[];
  try {
    names = await fs.readdir(NEWS_DIR);
  } catch {
    return [];
  }

  const articles = await Promise.all(
    names
      .filter((name) => name.endsWith('.md') && SLUG.test(name.slice(0, -3)))
      .map(async (name) => {
        const article = parseArticle(name.slice(0, -3), await fs.readFile(path.join(NEWS_DIR, name), 'utf8'));
        if (!article) console.warn(`Skipping news file with a missing title, date or body: ${name}`);
        return article;
      })
  );

  // An article with a future date stays hidden until then
  const now = Date.now();
  return articles.filter((a): a is FileArticle => a !== null && a.publishedAt.getTime() <= now);
}
