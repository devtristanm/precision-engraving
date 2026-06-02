"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { MagneticButton } from "@/components/shared/MagneticButton";

const services = [
  {
    id: "golf",
    number: "01",
    category: "Golf",
    title: "Golf Club Engraving",
    headline: "Every Stroke Tells Your Story",
    description:
      "Transform your golf equipment into a personalized statement of craftsmanship. Our precision engraving on putters, wedges, and irons combines artistic elegance with technical excellence — producing work that would make Scotty Cameron proud.",
    longDescription:
      "Whether you're engraving your initials on a beloved putter, adding a custom logo to your wedge set, or creating a one-of-a-kind gift for the golfer in your life, our craftsmen deliver results that elevate every piece from equipment to heirloom.",
    features: [
      "Putter face, cavity, and hosel engraving",
      "Wedge bounce and sole engraving",
      "Iron set personalization",
      "Custom logos, crests, and monograms",
      "Tournament and player edition work",
      "Fill paint and gilding options",
    ],
    specs: [
      { label: "Turnaround", value: "7–14 business days" },
      { label: "Materials", value: "Steel, Titanium, Copper" },
      { label: "Method", value: "CNC + Fiber Laser" },
      { label: "Min. Order", value: "1 club" },
    ],
    color: "#1a1410",
    accentColor: "#D4AF37",
    gradient: "from-[#1a1410] to-[#0B0B0B]",
  },
  {
    id: "firearm",
    number: "02",
    category: "Firearms",
    title: "Firearm Component Engraving",
    headline: "Precision on Precision",
    description:
      "Heritage-quality engraving for firearm components where legally permitted. Our work honors the tradition of American gunsmithing while leveraging modern CNC and laser technology for flawless, repeatable results.",
    longDescription:
      "From slide engraving on semi-automatic pistols to decorative work on revolver frames and rifle receivers, every project is executed with absolute precision and full compliance with applicable federal and state regulations.",
    features: [
      "Pistol slide and frame engraving",
      "Revolver cylinder and frame work",
      "Rifle receiver engraving",
      "Custom scrollwork and floral patterns",
      "Text, serial presentation, and maker's mark",
      "ATF-compliant manufacturer marking",
    ],
    specs: [
      { label: "Turnaround", value: "10–21 business days" },
      { label: "Materials", value: "Steel, Aluminum, Stainless" },
      { label: "Method", value: "CNC + Fiber Laser" },
      { label: "Compliance", value: "ATF Reg. Compliant" },
    ],
    color: "#0f1419",
    accentColor: "#8BA3C0",
    gradient: "from-[#0f1419] to-[#0B0B0B]",
  },
  {
    id: "trophy",
    number: "03",
    category: "Trophies & Awards",
    title: "Trophy & Award Engraving",
    headline: "Honor Excellence with Permanence",
    description:
      "Every achievement deserves recognition that lasts. We engrave trophies, plaques, crystal awards, medallions, and memorabilia with the precision and elegance that champions expect — turning milestones into cherished mementos.",
    longDescription:
      "From annual corporate awards to tournament championships, from retirement plaques to athletic records, our engraving brings permanence and prestige to every accomplishment. Volume pricing available for events and tournaments.",
    features: [
      "Crystal and glass award engraving",
      "Metal trophy and plaque lettering",
      "Medallion and coin engraving",
      "Perpetual trophy nameplates",
      "Memorial and recognition plaques",
      "Consistent batch quality for events",
    ],
    specs: [
      { label: "Turnaround", value: "5–10 business days" },
      { label: "Materials", value: "Metal, Crystal, Glass" },
      { label: "Method", value: "Fiber Laser + Rotary" },
      { label: "Bulk Pricing", value: "10+ pieces" },
    ],
    color: "#1a1510",
    accentColor: "#D4AF37",
    gradient: "from-[#1a1510] to-[#0B0B0B]",
  },
  {
    id: "corporate",
    number: "04",
    category: "Corporate",
    title: "Corporate Gifts & Branding",
    headline: "Make Your Brand Unforgettable",
    description:
      "Elevate your corporate relationships with bespoke engraved gifts that clients, executives, and partners will keep forever. Custom branding on premium metal accessories that communicate quality, appreciation, and attention to detail.",
    longDescription:
      "From exclusive boardroom gifts to event souvenirs and employee recognition awards, our corporate engraving solutions scale from single pieces to thousands — all with the same uncompromising quality your brand deserves.",
    features: [
      "Executive pen and stationery sets",
      "Money clips, flasks, and barware",
      "Custom metal business card holders",
      "Branded paperweights and desk accessories",
      "Event souvenirs and conference gifts",
      "White-label and OEM programs",
    ],
    specs: [
      { label: "Turnaround", value: "7–21 business days" },
      { label: "Volume", value: "1–5,000+ units" },
      { label: "Method", value: "Laser + CNC" },
      { label: "Bulk Discount", value: "10+ units" },
    ],
    color: "#0f1018",
    accentColor: "#C0C0C0",
    gradient: "from-[#0f1018] to-[#0B0B0B]",
  },
  {
    id: "custom",
    number: "05",
    category: "Custom Projects",
    title: "Custom CNC & Laser Engraving",
    headline: "If You Can Imagine It, We Can Engrave It",
    description:
      "Have a project that doesn't fit a standard category? Our state-of-the-art CNC and fiber laser systems can handle virtually any metal surface and any design complexity — from fine portrait work to deep 3D relief engraving.",
    longDescription:
      "Artists, manufacturers, custom knife makers, watchmakers, jewelers, and engineers trust us with their most demanding engraving work. We operate with tolerances measured in thousandths of an inch and never compromise on quality.",
    features: [
      "Fine-line portrait and photo engraving",
      "3D relief and dimensional engraving",
      "Deep engraving for knife and blade work",
      "Jewelry and watchcase engraving",
      "Industrial marking and part identification",
      "Any metal: steel, titanium, copper, silver, gold",
    ],
    specs: [
      { label: "Turnaround", value: "Project-dependent" },
      { label: "Precision", value: "±0.001 inch" },
      { label: "Method", value: "CNC + Fiber Laser" },
      { label: "Min. Order", value: "1 piece" },
    ],
    color: "#101a15",
    accentColor: "#7CB87C",
    gradient: "from-[#101a15] to-[#0B0B0B]",
  },
];

export function ServicesPageContent() {
  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%)",
          }}
        />

        {/* Floating geometry */}
        <div className="absolute top-20 right-[10%] opacity-[0.04]">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <svg viewBox="0 0 200 200" fill="none" className="w-64 h-64">
              <polygon
                points="100,10 190,55 190,145 100,190 10,145 10,55"
                stroke="#D4AF37"
                strokeWidth="1"
              />
            </svg>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
          <ScrollReveal direction="up">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-medium">
                What We Offer
              </span>
              <div className="h-px w-8 bg-[#D4AF37]" />
            </div>
          </ScrollReveal>

          <AnimatedText
            text="Premium Engraving Services"
            as="h1"
            className="font-[var(--font-heading)] text-[clamp(3rem,8vw,7rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
            delay={0.1}
          />

          <ScrollReveal direction="up" delay={0.3}>
            <p className="text-[#9A9A9A] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              Five specialized engraving disciplines, one uncompromising standard
              of quality.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#F5D073] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
            >
              Get a Quote
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-12">
        {services.map((service, index) => (
          <ServiceBlock key={service.id} service={service} index={index} />
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-[#080808]">
        <div className="metallic-line mb-24" />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal direction="up">
            <AnimatedText
              text="Ready to Start Your Project?"
              className="font-[var(--font-heading)] text-[clamp(2rem,5vw,4rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
              delay={0}
            />
            <p className="text-[#9A9A9A] text-lg mb-10 max-w-xl mx-auto">
              Get a free quote in minutes. Our team responds within 24 hours
              with a detailed proposal.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-3 px-10 py-4 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#F5D073] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              >
                Get Free Quote
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-3 px-10 py-4 border border-white/15 text-[#F8F8F8] text-sm tracking-widest uppercase font-semibold rounded-sm hover:border-[#D4AF37]/30 hover:text-[#D4AF37] transition-all duration-300"
              >
                View Gallery
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

function ServiceBlock({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <div
      id={service.id}
      className="relative py-24 border-t border-white/[0.05] overflow-hidden scroll-mt-24"
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse 60% 50% at ${isEven ? "20%" : "80%"} 50%, ${service.accentColor}08 0%, transparent 60%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start ${
            isEven ? "" : "lg:[direction:rtl] [&>*]:[direction:ltr]"
          }`}
        >
          {/* Content */}
          <div>
            <ScrollReveal direction={isEven ? "right" : "left"}>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="font-[var(--font-heading)] text-6xl font-bold opacity-10 leading-none"
                  style={{ color: service.accentColor }}
                >
                  {service.number}
                </span>
                <span
                  className="text-xs tracking-[0.4em] uppercase font-medium"
                  style={{ color: service.accentColor }}
                >
                  {service.category}
                </span>
              </div>

              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#F8F8F8] leading-tight mb-3">
                {service.title}
              </h2>
              <p
                className="font-[var(--font-heading)] text-xl italic mb-6"
                style={{ color: service.accentColor + "99" }}
              >
                {service.headline}
              </p>
              <p className="text-[#9A9A9A] leading-relaxed mb-4">
                {service.description}
              </p>
              <p className="text-[#9A9A9A] leading-relaxed mb-8">
                {service.longDescription}
              </p>

              <Link
                href="/quote"
                className="inline-flex items-center gap-3 px-7 py-3.5 text-sm tracking-widest uppercase font-semibold text-[#0B0B0B] rounded-sm transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.3)]"
                style={{ backgroundColor: service.accentColor }}
              >
                Quote This Service
                <ArrowRight size={14} />
              </Link>
            </ScrollReveal>
          </div>

          {/* Features + Specs */}
          <div className="space-y-6">
            {/* Features */}
            <ScrollReveal direction={isEven ? "left" : "right"} delay={0.15}>
              <div
                className="p-6 rounded-sm border"
                style={{
                  background: `linear-gradient(135deg, ${service.color}99 0%, rgba(11,11,11,0.8) 100%)`,
                  borderColor: `${service.accentColor}18`,
                }}
              >
                <h3 className="text-sm font-semibold tracking-widest uppercase mb-5" style={{ color: service.accentColor }}>
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-[#9A9A9A]">
                      <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: service.accentColor }} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Specs */}
            <ScrollReveal direction={isEven ? "left" : "right"} delay={0.25}>
              <div className="grid grid-cols-2 gap-3">
                {service.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-4 rounded-sm border border-white/[0.05] bg-white/[0.02]"
                  >
                    <div className="text-xs text-[#9A9A9A] tracking-wider uppercase mb-1">
                      {spec.label}
                    </div>
                    <div className="text-sm font-medium text-[#F8F8F8]">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
