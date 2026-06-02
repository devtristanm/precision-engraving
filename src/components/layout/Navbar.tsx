"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { ease, duration, springs, stagger } from "@/lib/animation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // Background opacity based on scroll
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  // Close mobile on route change
  useEffect(() => { setIsOpen(false); }, [pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", ...springs.gentle, delay: 0.1 }}
      >
        {/* Glass background */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: bgOpacity }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 bg-[#0B0B0B]/90"
            style={{ backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)" }}
          />
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.2), transparent)",
              opacity: bgOpacity,
            }}
          />
        </motion.div>

        <nav
          className="relative max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between"
          style={{ height: scrolled ? 60 : 76, transition: "height 0.4s cubic-bezier(0.25,0.1,0.25,1)" }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="Precision Engraving Co.">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.05 }}
              transition={{ type: "spring", ...springs.crisp }}
            >
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <motion.polygon
                  points="18,2 34,10 34,26 18,34 2,26 2,10"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                />
                <polygon points="18,8 28,13 28,23 18,28 8,23 8,13" fill="none" stroke="#D4AF37" strokeWidth="0.7" opacity="0.45" />
                <circle cx="18" cy="18" r="3" fill="#D4AF37" />
                <motion.line x1="18" y1="2" x2="18" y2="8" stroke="#D4AF37" strokeWidth="0.8" />
                <motion.line x1="18" y1="28" x2="18" y2="34" stroke="#D4AF37" strokeWidth="0.8" />
                <motion.line x1="2" y1="10" x2="8" y2="13" stroke="#D4AF37" strokeWidth="0.8" />
                <motion.line x1="28" y1="23" x2="34" y2="26" stroke="#D4AF37" strokeWidth="0.8" />
                <motion.line x1="34" y1="10" x2="28" y2="13" stroke="#D4AF37" strokeWidth="0.8" />
                <motion.line x1="8" y1="23" x2="2" y2="26" stroke="#D4AF37" strokeWidth="0.8" />
              </svg>
            </motion.div>
            <div>
              <div className="text-[#F8F8F8] font-[var(--font-heading)] text-sm font-semibold tracking-[0.15em] uppercase leading-none">
                Precision
              </div>
              <div className="text-[#D4AF37] font-[var(--font-heading)] text-xs font-medium tracking-[0.25em] uppercase leading-none mt-0.5">
                Engraving Co.
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <NavLink key={link.href} link={link} active={pathname === link.href} index={i} />
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <MagneticButton
              className="relative overflow-hidden px-6 py-2.5 text-xs tracking-widest uppercase font-semibold text-[#0B0B0B] bg-[#D4AF37] rounded-sm transition-shadow duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
              onClick={() => (window.location.href = "/quote")}
            >
              <motion.span
                className="absolute inset-0 bg-[#F5D073]"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: duration.normal, ease: ease.out }}
              />
              <span className="relative">Get a Quote</span>
            </MagneticButton>
          </div>

          {/* Mobile toggle */}
          <motion.button
            className="md:hidden relative z-10 w-10 h-10 flex items-center justify-center text-[#F8F8F8] hover:text-[#D4AF37] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: duration.fast, ease: ease.out }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: duration.fast, ease: ease.out }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>
      </motion.header>

      {/* ── Mobile full-screen menu ──────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-[#0B0B0B]"
              initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
              animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
              exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
              transition={{ duration: 0.6, ease: ease.sharp }}
            />

            {/* Content */}
            <motion.div
              className="fixed inset-0 z-40 flex flex-col px-8 pt-28 pb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <nav className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 60, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, x: 40, filter: "blur(4px)" }}
                    transition={{
                      type: "spring",
                      stiffness: 90,
                      damping: 20,
                      delay: i * 0.07 + 0.15,
                    }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "group flex items-center justify-between py-5 font-[var(--font-heading)] text-3xl font-medium border-b border-white/[0.04] transition-colors duration-300",
                        pathname === link.href ? "text-[#D4AF37]" : "text-[#F8F8F8] hover:text-[#D4AF37]"
                      )}
                    >
                      {link.label}
                      <motion.div
                        initial={{ x: -8, opacity: 0 }}
                        whileHover={{ x: 0, opacity: 1 }}
                        className="text-[#D4AF37]"
                      >
                        <ChevronRight size={20} />
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="mt-10"
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: duration.normal, delay: 0.4 }}
              >
                <Link
                  href="/quote"
                  className="block w-full text-center py-4 px-8 text-sm tracking-widest uppercase font-semibold text-[#0B0B0B] bg-[#D4AF37] rounded-sm hover:bg-[#F5D073] transition-colors duration-300"
                >
                  Get a Free Quote
                </Link>
              </motion.div>

              <motion.div
                className="mt-auto flex items-center gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: duration.slow, delay: 0.5 }}
              >
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#9A9A9A] hover:text-[#D4AF37] transition-colors text-sm tracking-widest uppercase">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                  Instagram
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#9A9A9A] hover:text-[#D4AF37] transition-colors text-sm tracking-widest uppercase">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                  Facebook
                </a>
              </motion.div>

              {/* Decorative geo */}
              <div className="absolute bottom-0 right-0 w-56 h-56 opacity-[0.03] pointer-events-none">
                <svg viewBox="0 0 200 200" fill="none">
                  <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" stroke="#D4AF37" strokeWidth="1" />
                  <polygon points="100,40 160,70 160,130 100,160 40,130 40,70" stroke="#D4AF37" strokeWidth="0.5" />
                </svg>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Sticky mobile CTA ───────────────────────────────────────────────── */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-30 md:hidden p-4"
        style={{
          background: "linear-gradient(to top, #0B0B0B 50%, transparent)",
        }}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", ...springs.gentle, delay: 1.5 }}
      >
        <motion.div whileTap={{ scale: 0.97 }}>
          <Link
            href="/quote"
            className="block w-full text-center py-4 text-sm tracking-widest uppercase font-semibold text-[#0B0B0B] bg-[#D4AF37] rounded-sm hover:bg-[#F5D073] transition-colors duration-300 active:scale-95"
          >
            Get a Free Quote
          </Link>
        </motion.div>
      </motion.div>
    </>
  );
}

function NavLink({
  link,
  active,
  index,
}: {
  link: { label: string; href: string };
  active: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.07, type: "spring", ...springs.gentle }}
    >
      <Link
        href={link.href}
        className={cn(
          "relative text-xs tracking-widest uppercase font-medium transition-colors duration-300 group py-1",
          active ? "text-[#D4AF37]" : "text-[#9A9A9A] hover:text-[#F8F8F8]"
        )}
      >
        {link.label}

        {/* Active indicator */}
        {active && (
          <motion.span
            className="absolute -bottom-1 left-0 right-0 h-px bg-[#D4AF37]"
            layoutId="nav-underline"
            transition={{ type: "spring", ...springs.snappy }}
          />
        )}

        {/* Hover indicator */}
        {!active && (
          <motion.span
            className="absolute -bottom-1 left-0 h-px bg-[#D4AF37]/50 w-full"
            initial={{ scaleX: 0, originX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: duration.fast, ease: ease.out }}
          />
        )}
      </Link>
    </motion.div>
  );
}
