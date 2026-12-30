import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import Hero from "@/components/Hero";
import NewsPreview from "@/components/NewsPreview";
import { getOwnArticles } from "@/lib/ownArticles";
import { SITE_ABOUT } from "@/lib/site";
import styles from "./home.module.css";

export const revalidate = 1800;

// Written out on every page: the relative "./" became "/index" here when Vercel rebuilt the page
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

// Short versions of the answers in src/data/faqData.ts. Keep the two in step.
const BEFORE_YOU_SIGN_UP = [
  {
    term: "Countries",
    detail:
      "Rainbet doesn't accept players from the United States, the United Kingdom, Australia, Austria, France, Germany, the Netherlands, Spain and some other countries.",
  },
  {
    term: "Withdrawals",
    detail: "You need to bet a deposit at least once (1x) before you can withdraw it.",
  },
  {
    term: "Payments",
    detail:
      "Rainbet handles every deposit and withdrawal. It accepts cryptocurrencies including Bitcoin, Ethereum, Litecoin and Solana.",
  },
  {
    term: "VIP program",
    detail:
      "Players qualify after $2,500,000 in lifetime wagers, and Rainbet decides who is accepted. Never bet more than you can afford in order to reach a level.",
  },
];

export default async function Home() {
  const articles = await getOwnArticles(3);

  return (
    <div className={`${display.variable} ${styles.page}`}>
      <Hero />
      {/* Bonus codes are hidden for now: add <BonusCodeDrops /> here to bring them back */}

      <section className={styles.rakeback}>
        <div className={`${styles.wrap} ${styles.rakebackGrid}`}>
          <h2 className={styles.heading}>How rakeback works</h2>
          <div className={styles.rakebackText}>
            <p className={styles.rakebackLead}>
              Rakeback returns a small part of what you wager. You can claim it every 15 minutes.
            </p>
            <p>
              Boosts don&apos;t stack, so only the highest one applies at any time. Rakeback does not remove the house
              edge, so you can still lose money overall.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.news}>
        <NewsPreview initialArticles={articles} />
      </section>

      <section id="before-you-sign-up" className={styles.before}>
        <div className={`${styles.wrap} ${styles.beforeGrid}`}>
          <h2 className={styles.heading}>Before you sign up</h2>
          <dl className={styles.facts}>
            {BEFORE_YOU_SIGN_UP.map(({ term, detail }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.about}>
        <div className={styles.wrap}>
          <h2 className={styles.heading}>What is RainbetVIP?</h2>
          <p>{SITE_ABOUT} We cover new games and features, and explain how payments and rewards work.</p>
          <Link href="/faq" className={styles.textLink}>
            Read answers about rakeback, VIP and wagering
          </Link>
        </div>
      </section>
    </div>
  );
}
