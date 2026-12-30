import Link from "next/link";
import Hero from "@/components/Hero";
import NewsPreview from "@/components/NewsPreview";
import { getOwnArticles } from "@/lib/ownArticles";
import { SITE_ABOUT } from "@/lib/site";

export const revalidate = 1800;

export default async function Home() {
  const articles = await getOwnArticles(3);

  return (
    <div className="font-sans relative">
      {/* Continuous background gradient overlay */}
      <div className="absolute inset-0 rbv-gradient-mesh opacity-20" />

      <div className="relative z-10">
        <Hero />
        {/* Bonus codes are hidden for now: add <BonusCodeDrops /> here to bring them back */}
        <section className="mx-auto w-full max-w-6xl px-6 py-16">
          <NewsPreview initialArticles={articles} />
        </section>
        <section className="mx-auto w-full max-w-3xl px-6 pb-16 text-center">
          <h2 className="text-2xl font-bold mb-4">What is RainbetVIP?</h2>
          <p className="text-white/70 mb-4">
            {SITE_ABOUT} We cover new games and features, and explain how payments and rewards work.
          </p>
          <Link href="/faq" className="text-cyan-400 hover:text-cyan-300 underline">
            Read answers about rakeback, VIP and wagering
          </Link>
        </section>
      </div>
    </div>
  );
}
