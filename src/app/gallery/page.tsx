import type { Metadata } from "next";
import { GalleryPageContent } from "@/components/pages/GalleryPageContent";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse our portfolio of premium engraving work — golf clubs, firearm components, trophies, corporate gifts, and custom projects. See the precision and artistry in every piece.",
};

export default function GalleryPage() {
  return <GalleryPageContent />;
}
