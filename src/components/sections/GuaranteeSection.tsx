"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { ease, duration, springs } from "@/lib/animation";

const guarantees = [
  {
    title: "Digital Proof First",
    body: "You see an exact preview of your engraving on your piece before we touch the machine. No surprises, no misunderstandings.",
    icon: "◈",
  },
  {
    title: "Free Revisions",
    body: "If the finished piece doesn't match your approved proof, we re-engrave it at no charge. No debates, no fine print.",
    icon: "↺",
  },
  {
    title: "Insured Shipping Both Ways",
    body: "Your piece is fully insured from the moment it leaves your hands to the moment it returns. We absorb all transit risk.",
    icon: "◎",
  },
  {
    title: "Confidentiality",
    body: "Client designs, custom logos, and personal details are never shared, reused, or published without explicit written consent.",
    icon: "⊘",
  },
];

export function GuaranteeSection() {
  return (
    <section className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Metallic top line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)",
          transformOrigin: "center",
        }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: ease.out }}
      />

      {/* Large background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-[var(--font-heading)] font-bold text-[18vw] text-white/[0.012] leading-none whitespace-nowrap"
        >
          GUARANTEED
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          <div className="lg:w-2/5 flex-shrink-0">
            <ScrollReveal variant="blurSlide">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-[#D4AF37]" />
                <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-medium">Our Promise</span>
              </div>
            </ScrollReveal>

            <AnimatedText
              text="The Precision Guarantee"
              variant="skew"
              className="font-[var(--font-heading)] text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
              delay={0.1}
            />

            <ScrollReveal variant="blurSlide" delay={0.2}>
              <p className="text-[#9A9A9A] leading-relaxed mb-8 text-sm max-w-md">
                We don&apos;t offer cheap reassurances. We back every order with
                concrete, specific commitments that remove every reason not to
                work with us.
              </p>

              <div className="flex items-start gap-4 p-5 rounded-sm border border-[#D4AF37]/15 bg-[#D4AF37]/5 mb-8">
                <ShieldCheck size={20} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-[#F8F8F8] text-sm leading-relaxed">
                  <strong className="text-[#D4AF37]">Not satisfied?</strong> We&apos;ll
                  redo the piece at no cost or refund your engraving fee in full.
                  No questions asked.
                </p>
              </div>

              <Link
                href="/quote"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D4AF37] text-[#0B0B0B] text-xs tracking-widest uppercase font-bold rounded-sm hover:bg-[#F5D073] transition-colors duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              >
                Start Risk-Free
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight size={14} />
                </motion.span>
              </Link>
            </ScrollReveal>
          </div>

          {/* Guarantee cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guarantees.map((g, i) => (
              <motion.div
                key={g.title}
                className="p-6 rounded-sm border border-white/[0.05] bg-white/[0.015] hover:border-[#D4AF37]/15 transition-colors duration-400 group"
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 85,
                  damping: 20,
                  delay: i * 0.08 + 0.1,
                }}
                whileHover={{ scale: 1.01 }}
              >
                <div className="font-[var(--font-heading)] text-2xl text-[#D4AF37] mb-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  {g.icon}
                </div>
                <h4 className="font-[var(--font-heading)] text-base font-semibold text-[#F8F8F8] mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {g.title}
                </h4>
                <p className="text-[#9A9A9A] text-sm leading-relaxed">{g.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
