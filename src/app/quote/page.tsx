import type { Metadata } from "next";
import { QuotePageContent } from "@/components/pages/QuotePageContent";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a free custom engraving quote. Our simple 5-step process makes it easy to start your project. Fast turnaround, premium results.",
};

export default function QuotePage() {
  return <QuotePageContent />;
}
