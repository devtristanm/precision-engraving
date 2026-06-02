import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { RecentProjects } from "@/components/sections/RecentProjects";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { GuaranteeSection } from "@/components/sections/GuaranteeSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Precision Engraving Co. | Premium Custom Engraving",
  description:
    "Award-winning custom engraving for golf clubs, putters, wedges, firearm components, trophies, awards, and corporate gifts. Precision CNC and laser engraving crafted to last.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <WhyUsSection />
      <RecentProjects />
      <ProcessSection />
      <GuaranteeSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
