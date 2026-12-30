import { SITE_ABOUT } from "@/lib/site";

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  source?: { label: string; url: string };
};

// Also used for the FAQ structured data and /llms.txt. The homepage (src/app/page.tsx) repeats some answers in short form.
// Update this date (shown on the page and in the sitemap) whenever an answer changes.
export const faqUpdated = "2026-12-30";

const faqData: FAQItem[] = [
  {
    id: "what-is-rainbetvip",
    question: "What is RainbetVIP?",
    answer: `${SITE_ABOUT} We cover new games and features, explain how payments and rewards work, and may earn a commission if you sign up through our links.`,
  },
  {
    id: "q1",
    question: "What is the current Rainbet offer?",
    answer:
      "The current offer is a 20% rakeback boost for 72 hours. Rainbet lists it as the boost for redeeming an affiliate code. Boosts don't stack, so only the highest one applies at any time. Check the current terms at Rainbet before you sign up.",
    source: { label: "Rainbet: Rewards Overview", url: "https://help.rainbet.com/en/articles/9171035-rewards-overview" },
  },
  {
    id: "rakeback",
    question: "How does rakeback work at Rainbet?",
    answer:
      "Rakeback returns a small part of what you wager. Rainbet bases it on your total wagered amount and lets you claim it every 15 minutes, with a portion going to your Daily Reload. It does not remove the house edge, so you can still lose money overall.",
    source: { label: "Rainbet: Rewards Overview", url: "https://help.rainbet.com/en/articles/9171035-rewards-overview" },
  },
  {
    id: "q2",
    question: "What is Rainbet's wagering requirement on deposits?",
    answer:
      "You need to bet the value of a deposit at least once (1x) before you can withdraw it. A $10 deposit means $10 in total bets. Sports bets count once they are settled. Promotions can have their own terms.",
    source: { label: "Rainbet: Wager Requirement for Deposits", url: "https://help.rainbet.com/en/articles/16312455-wager-requirement-for-deposits" },
  },
  {
    id: "q3",
    question: "How do you join the Rainbet VIP program, and what does it include?",
    answer:
      "Rainbet says players qualify after $2,500,000 in lifetime wagers, and it decides who is accepted. Members get a dedicated VIP host, tailored bonuses and priority withdrawals. Never bet more than you can afford in order to reach a level.",
    source: { label: "Rainbet: VIP Program", url: "https://help.rainbet.com/en/articles/15265421-vip-program" },
  },
  {
    id: "countries",
    question: "Which countries does Rainbet not accept?",
    answer:
      "Rainbet's terms exclude the United States, the United Kingdom, Australia, Austria, France, Germany, the Netherlands and Spain, among others. The list can change, so read the current terms before you sign up. You must also be at least 18, or older where local law says so.",
    source: { label: "Rainbet: Terms and Conditions", url: "https://rainbet.com/terms" },
  },
  {
    id: "q4",
    question: "Which payment methods and withdrawals are supported?",
    answer:
      "Deposits and withdrawals are handled by Rainbet, not by this site. Rainbet accepts cryptocurrencies including Bitcoin, Ethereum, Litecoin, Solana, Tron, Dogecoin, XRP and USDT. Check its cashier for current methods, minimums and withdrawal times.",
  },
  {
    id: "q5",
    question: "Where can I get help with gambling?",
    answer:
      "Visit BeGambleAware.org and set limits. If gambling stops being fun, seek help immediately.",
    source: { label: "BeGambleAware.org", url: "https://www.begambleaware.org" },
  },
  {
    id: "q6",
    question: "How can I contact support?",
    answer: "For help with your casino account, deposits, or withdrawals, contact Rainbet directly at rainbet.com. For questions about this website, email support@rainbetvip.com. We will never ask for your password or wallet details.",
  },
];

export default faqData;
