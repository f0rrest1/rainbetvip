// Facts about the site, shared by the visible pages, the structured data and llms.txt
// so that they always say the same thing.

export const SITE_URL = "https://www.rainbetvip.com";
export const SITE_NAME = "RainbetVIP";

export const SITE_ABOUT =
  "RainbetVIP is an independent affiliate and news site about Rainbet, the crypto casino and sportsbook at rainbet.com. It is not the official Rainbet website.";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function articleUrl(article: { slug?: string; id: string }): string {
  return `${SITE_URL}/news/${encodeURIComponent(article.slug || article.id)}`;
}
