import type { Metadata } from "next";
import NewsList from "@/components/news/NewsList";
import { getOwnArticles } from "@/lib/ownArticles";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Rainbet and Gambling Industry News",
  description: "New Rainbet Originals, exclusive slots and feature updates, plus gambling industry news.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const articles = await getOwnArticles(12);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-white">Latest Gambling Industry News</h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto">
          Stay up to date with the latest gambling industry news, including updates from Rainbet and other industry leaders.
        </p>
      </div>
      <NewsList initialArticles={articles} />
    </div>
  );
}
