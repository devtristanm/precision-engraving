"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const footerLinks = {
  services: [
    { label: "Golf Club Engraving", href: "/services#golf" },
    { label: "Firearm Engraving", href: "/services#firearm" },
    { label: "Trophy & Awards", href: "/services#trophy" },
    { label: "Corporate Gifts", href: "/services#corporate" },
    { label: "Custom Projects", href: "/services#custom" },
  ],
  company: [
    { label: "Home", href: "/" },
    { label: "Gallery", href: "/gallery" },
    { label: "Get a Quote", href: "/quote" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-white/5">
      {/* Top metallic line */}
      <div className="metallic-line" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <ScrollReveal direction="up" delay={0} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <svg
                width="32"
                height="32"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polygon
                  points="18,2 34,10 34,26 18,34 2,26 2,10"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                />
                <circle cx="18" cy="18" r="3" fill="#D4AF37" />
              </svg>
              <div>
                <div className="text-[#F8F8F8] font-[var(--font-heading)] text-sm font-semibold tracking-[0.15em] uppercase">
                  Precision
                </div>
                <div className="text-[#D4AF37] font-[var(--font-heading)] text-xs font-medium tracking-[0.25em] uppercase">
                  Engraving Co.
                </div>
              </div>
            </div>
            <p className="text-[#9A9A9A] text-sm leading-relaxed mb-8 max-w-xs">
              Premium custom engraving services crafted with precision, passion,
              and uncompromising attention to detail.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#9A9A9A] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-300"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#9A9A9A] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-300"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="mailto:info@precisionengravingco.com"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#9A9A9A] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-300"
              >
                <Mail size={16} />
              </a>
            </div>
          </ScrollReveal>

          {/* Services */}
          <ScrollReveal direction="up" delay={0.1}>
            <h4 className="text-[#F8F8F8] text-xs font-semibold tracking-widest uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-[#9A9A9A] hover:text-[#D4AF37] text-sm transition-colors duration-300 group"
                  >
                    <span className="w-0 h-px bg-[#D4AF37] group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Company */}
          <ScrollReveal direction="up" delay={0.2}>
            <h4 className="text-[#F8F8F8] text-xs font-semibold tracking-widest uppercase mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-[#9A9A9A] hover:text-[#D4AF37] text-sm transition-colors duration-300 group"
                  >
                    <span className="w-0 h-px bg-[#D4AF37] group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal direction="up" delay={0.3}>
            <h4 className="text-[#F8F8F8] text-xs font-semibold tracking-widest uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-[#D4AF37] mt-1 flex-shrink-0" />
                <a
                  href="tel:+15551234567"
                  className="text-[#9A9A9A] hover:text-[#F8F8F8] text-sm transition-colors"
                >
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={14} className="text-[#D4AF37] mt-1 flex-shrink-0" />
                <a
                  href="mailto:info@precisionengravingco.com"
                  className="text-[#9A9A9A] hover:text-[#F8F8F8] text-sm transition-colors break-all"
                >
                  info@precisionengravingco.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-[#D4AF37] mt-1 flex-shrink-0" />
                <span className="text-[#9A9A9A] text-sm">
                  Available Nationwide
                  <br />
                  Ship-In Service
                </span>
              </li>
            </ul>

            <div className="mt-8 p-4 border border-white/5 rounded-sm bg-white/[0.02]">
              <div className="text-xs text-[#D4AF37] tracking-widest uppercase mb-2">
                Business Hours
              </div>
              <div className="text-sm text-[#9A9A9A] space-y-1">
                <div className="flex justify-between">
                  <span>Mon – Fri</span>
                  <span className="text-[#F8F8F8]">9am – 6pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-[#F8F8F8]">10am – 4pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-[#9A9A9A]">Closed</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#9A9A9A] text-xs tracking-wider">
            © {new Date().getFullYear()} Precision Engraving Co. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[#9A9A9A] text-xs tracking-wider">
              Crafted with precision. Built to last.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
