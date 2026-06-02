import type { Metadata } from "next";
import { ContactPageContent } from "@/components/pages/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Precision Engraving Co. Contact us for quotes, questions, and project consultations. We respond within 24 hours.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
