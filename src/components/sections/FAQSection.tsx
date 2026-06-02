"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { ease, duration, springs } from "@/lib/animation";

const faqs = [
  {
    question: "How worried should I be about sending in an expensive putter or firearm?",
    answer: "It's the most common concern we hear — and a fair one. Every piece you send is insured door-to-door. We use double-box packaging on all returns, and your item is treated with white-glove care throughout. In 15 years and 10,000+ pieces, we have never lost or permanently damaged a client's property. We also provide a tracking number the moment your piece ships back.",
    tag: "Top Question",
  },
  {
    question: "What if I don't like the result?",
    answer: "You approve a detailed digital proof before we touch the machine — so the finished piece will look exactly like what you signed off on. If for any reason the physical result doesn't match the approved proof, we redo it at no charge. If we can't achieve what you envisioned, we refund your engraving fee in full. No fine print.",
    tag: null,
  },
  {
    question: "How long does the entire process take?",
    answer: "Standard turnaround is 7–14 business days from digital proof approval — that includes shipping back to you. Rush service (3–5 business days) is available for most projects. We'll confirm the exact timeline before you commit. We have a 98% on-time delivery rate.",
    tag: null,
  },
  {
    question: "I don't have artwork. Can you design it for me?",
    answer: "Absolutely. Most of our clients don't arrive with a finished file. Describe your vision — whether it's a family crest, a custom monogram, a logo conversion, or a decorative scroll pattern — and our design team will prepare a proof for your review. A design fee applies for complex custom artwork. Simple text and monogram layouts are included.",
    tag: null,
  },
  {
    question: "How much does it cost?",
    answer: "Engraving pricing depends on the complexity of the design, the size of the surface area, the material, and the quantity. A basic monogram on a golf club starts around $75. Intricate full-coverage firearm engraving can range from $300 to $1,200+. The fastest way to get an accurate number is to submit a free quote request — we respond within 24 hours.",
    tag: null,
  },
  {
    question: "Can you handle large corporate orders?",
    answer: "Yes. Volume discounts apply to orders of 10 or more pieces. We have fulfilled batches of 500+ executive gifts, trophies, and promotional items with consistent quality across every piece. Contact us for a dedicated project manager and custom pricing.",
    tag: null,
  },
  {
    question: "Is firearm engraving legal?",
    answer: "Decorative and personalization engraving on legally-owned firearms is permitted under federal law. We are fully ATF compliant and never alter, remove, or obscure serial numbers. Customers are responsible for complying with their state's laws, and we reserve the right to decline any work that appears to violate applicable regulations.",
    tag: null,
  },
  {
    question: "What metals and materials can you engrave?",
    answer: "We engrave virtually all metals: stainless steel, titanium, carbon steel, aluminum, brass, copper, silver, gold, and most alloys. Our fiber laser system can also mark ceramics, certain polymers, and coated surfaces. If you're unsure about your material, send us a quick note — we'll tell you straight away.",
    tag: null,
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduce = useReducedMotion();

  return (
    <section className="relative py-32 bg-[#0B0B0B]" id="faq">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: sticky header */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <AnimatedLabel text="FAQ" className="mb-6" delay={0} />
            <AnimatedText
              text="Common Questions"
              variant="skew"
              className="font-[var(--font-heading)] text-[clamp(2.5rem,5vw,4rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
              delay={0.1}
            />
            <ScrollReveal variant="blurSlide" delay={0.2}>
              <p className="text-[#9A9A9A] leading-relaxed mb-8 max-w-md">
                Everything you need to know about our engraving services, process,
                and policies.
              </p>
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-2 text-[#D4AF37] text-sm tracking-widest uppercase font-medium group"
                whileHover="hover"
              >
                <span className="relative">
                  Contact Us Directly
                  <motion.span
                    className="absolute bottom-0 left-0 h-px bg-[#D4AF37] w-full"
                    initial={{ scaleX: 0, originX: 0 }}
                    variants={{ hover: { scaleX: 1 } }}
                    transition={{ duration: 0.3, ease: ease.out }}
                    style={{ bottom: -2 }}
                  />
                </span>
                <motion.svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="w-4 h-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  variants={{ hover: { x: 4 } }}
                  transition={{ type: "spring", ...springs.crisp }}
                >
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </motion.a>
            </ScrollReveal>

            {/* Decorative geo */}
            <motion.div
              className="hidden lg:block mt-16 opacity-[0.05]"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            >
              <svg viewBox="0 0 200 200" fill="none" className="w-44 h-44">
                <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" stroke="#D4AF37" strokeWidth="1" />
                <polygon points="100,35 165,68 165,132 100,165 35,132 35,68" stroke="#D4AF37" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="25" stroke="#D4AF37" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="5" fill="#D4AF37" />
              </svg>
            </motion.div>
          </div>

          {/* Right: accordion */}
          <motion.div
            className="space-y-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
            }}
          >
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: { question: string; answer: string; tag?: string | null };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { type: "spring", ...springs.gentle },
        },
      }}
    >
      <motion.div
        className="border rounded-sm overflow-hidden transition-colors duration-300"
        animate={{
          borderColor: isOpen ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.06)",
          backgroundColor: isOpen ? "rgba(212,175,55,0.02)" : "transparent",
        }}
        transition={{ duration: duration.fast, ease: ease.out }}
      >
        <motion.button
          className="w-full flex items-center justify-between p-6 text-left"
          onClick={onToggle}
          whileHover={{ backgroundColor: "rgba(255,255,255,0.01)" }}
          aria-expanded={isOpen}
        >
          <div className="flex items-center gap-3 pr-4 flex-1">
            <motion.span
              className="font-medium text-sm md:text-base"
              animate={{ color: isOpen ? "#D4AF37" : "#F8F8F8" }}
              transition={{ duration: duration.fast }}
            >
              {faq.question}
            </motion.span>
            {faq.tag && (
              <span className="flex-shrink-0 text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-sm bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-semibold hidden sm:inline-flex">
                {faq.tag}
              </span>
            )}
          </div>

          <motion.span
            className="flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center"
            animate={{
              borderColor: isOpen ? "rgba(212,175,55,0.4)" : "rgba(255,255,255,0.15)",
              backgroundColor: isOpen ? "rgba(212,175,55,0.1)" : "transparent",
              rotate: isOpen ? 0 : 0,
            }}
            transition={{ duration: duration.normal, ease: ease.out }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span
                  key="minus"
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: duration.fast, ease: ease.out }}
                >
                  <Minus size={12} className="text-[#D4AF37]" />
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  transition={{ duration: duration.fast, ease: ease.out }}
                >
                  <Plus size={12} className="text-[#9A9A9A]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: duration.normal, ease: ease.out }}
            >
              <motion.div
                className="px-6 pb-6"
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -4, opacity: 0 }}
                transition={{ duration: duration.normal, ease: ease.out, delay: 0.05 }}
              >
                <div className="h-px bg-white/[0.04] mb-4" />
                <p className="text-[#9A9A9A] text-sm leading-relaxed">{faq.answer}</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
