import FAQ from "@/components/faq/FAQ";
import { JsonLd } from "@/components/JsonLd";
import faqData, { faqUpdated } from "@/data/faqData";
import { SITE_URL, WEBSITE_ID } from "@/lib/site";

export const metadata = {
  title: "Rainbet FAQ: Rakeback, VIP, Wagering and Countries",
  description:
    "Short answers about Rainbet's current offer, rakeback, VIP program, wagering requirement, excluded countries and payments, with links to the sources.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${SITE_URL}/faq`,
          url: `${SITE_URL}/faq`,
          name: "Rainbet: Frequently Asked Questions",
          inLanguage: "en",
          dateModified: faqUpdated,
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: faqData.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <h1 className="text-2xl font-bold mb-2">Rainbet: Frequently Asked Questions</h1>
      <p className="text-sm text-white/60 mb-4">
        Last checked{" "}
        <time dateTime={faqUpdated}>
          {new Date(faqUpdated).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          })}
        </time>
      </p>
      <FAQ />
    </div>
  );
}
