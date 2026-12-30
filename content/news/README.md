# News articles

Each article is one file, `content/news/<slug>.md`. Merging it to `main` publishes it.
If `date` is in the future, the article stays hidden until then and appears within about 30 minutes of it.
The file name becomes the address: `/news/<slug>`. Use lowercase letters, numbers and hyphens.

```
---
title: Rainbet adds a new Original
date: 2026-12-26T12:00:00Z
excerpt: One or two sentences shown on the news list and in search results.
featured: true
---

Article text in Markdown. Do not repeat the title as a heading.
```

If you change the facts in an article later, add `updated: 2027-01-15T12:00:00Z` under `date`. It shows on the page and tells search engines to look again.

Articles written in the admin panel still work and appear in the same list.

## Rules for every article

- Only state facts found in a source you can name. If a launch date or figure is not published, leave it out.
- One article a week at most. If there is nothing new, publish nothing.
- Order of priority: new Rainbet Originals, then exclusive slots, then other Rainbet features and events.
- Check the existing articles first, including the ones at `/api/news?days=1`, and never cover the same launch twice.
- Do not say or imply that this is the official Rainbet website.
- No promises about winning, no "risk-free", no advice on getting around country blocks or VPNs, nothing aimed at under-18s.
- Link to Rainbet with `https://rainbet.com/?r=frost`.
- End with the 18+ line used in the existing articles.
