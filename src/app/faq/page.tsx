import FAQ from "@/components/faq/FAQ";

export const metadata = {
  title: "FAQ",
  description: "Answers about RainbetVIP, bonus codes, wagering requirements, payments and support.",
};

export default function FAQPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Frequently Asked Questions</h1>
      <FAQ />
    </div>
  );
}



