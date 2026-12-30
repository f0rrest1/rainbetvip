# RainbetVIP website

Independent Rainbet affiliate and news site at https://www.rainbetvip.com. It is **not** the official Rainbet website, and nothing on it may say or imply that it is.

**This repository is public.** Never commit keys, passwords, partner information or private notes. That includes this file.

## How it fits together

- Next.js on Vercel. Anything pushed to `main` goes live in about a minute.
- Firebase stores the admin panel's settings, the bonus codes and the older articles. They can't be changed from this repository, only by the owner in `/admin`.
- Saved Firebase settings override the defaults in `src/lib/defaultSettings.ts`, except for retired offers, which that file filters out.
- `src/lib/unifiedNewsService.ts` merges the articles in `content/news/`, the Firebase articles and outside news feeds.
- Each page has its own canonical address. `src/app/sitemap.ts` and `src/app/robots.ts` produce the sitemap and `robots.txt`.
- `src/data/faqData.ts` feeds the FAQ page, its structured data and `/llms.txt`. Structured data must only say what visitors can see: no hidden text or text written only for bots.

## Content rules

- Current offer: **20% rakeback boost for 72 hours**. There is no deposit bonus, so never mention one as an offer.
- Affiliate link: `https://rainbet.com/?r=frost`
- Never promise winnings or help people get around country blocks. Nothing aimed at under-18s.
- Leave the "Best Stake Alternatives 2025" article as it is.
- The homepage bonus codes section is hidden for now. To bring it back, add `<BonusCodeDrops />` to `src/app/page.tsx`.

## News articles

Each article is a file, `content/news/<slug>.md`. Read `content/news/README.md` before writing one: it has the format and the rules. A future `date` keeps an article hidden until then.

At most one article a week, and only news confirmed by Rainbet's own site or account, or by two independent sources. If nothing is new, publish nothing.

## Making a change

1. Run `npm ci`, then `npm run lint` and `npm run build`. Without Firebase settings the build logs "Firebase configuration is not available" and still succeeds.
2. Push to `main`.
3. Check the live page.

Ask the owner before spending money, contacting anyone, changing the domain or logo, or deleting anything. The owner is not a developer, so explain things in plain English.
