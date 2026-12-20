import type { Metadata } from "next";

// Keep staff pages out of search results.
export const metadata: Metadata = {
  title: "Site staff",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
