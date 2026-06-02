import type { Metadata } from "next";
import { ServicesPageContent } from "@/components/pages/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our full range of premium engraving services: golf club engraving, firearm component engraving, trophy and award engraving, corporate gifts, and custom CNC/laser projects.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
