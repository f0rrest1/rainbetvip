import faqData, { faqUpdated } from "@/data/faqData";
import { getOwnArticles } from "@/lib/ownArticles";
import { SITE_ABOUT, SITE_NAME, SITE_URL, articleUrl } from "@/lib/site";

// A plain-text summary of the site for AI tools (https://llmstxt.org).
// Built from the same FAQ and articles visitors see, so it never says anything the site doesn't.

export const dynamic = "force-static";
export const revalidate = 1800;

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

export async function GET() {
  const articles = await getOwnArticles();

  const body = [
    `# ${SITE_NAME}`,
    `> ${SITE_ABOUT}`,
    "The site may earn a commission from sign-ups through its links. It is for adults (18+) only.",
    "## Pages",
    [
      `- [Home](${SITE_URL}): current offer and latest articles`,
      `- [News](${SITE_URL}/news): Rainbet and gambling industry news`,
      `- [FAQ](${SITE_URL}/faq): the answers below, with sources`,
    ].join("\n"),
    "## Articles",
    articles
      .map((a) => `- [${oneLine(a.title)}](${articleUrl(a)})${a.excerpt ? `: ${oneLine(a.excerpt)}` : ""}`)
      .join("\n"),
    `## Questions and answers (checked ${faqUpdated})`,
    ...faqData.map(
      (item) => `### ${item.question}\n\n${item.answer}${item.source ? `\n\nSource: ${item.source.url}` : ""}`
    ),
  ];

  return new Response(body.filter(Boolean).join("\n\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
