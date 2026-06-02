"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { MagneticButton } from "@/components/shared/MagneticButton";

export function ContactPageContent() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
          <ScrollReveal direction="up">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-medium">
                Contact Us
              </span>
              <div className="h-px w-8 bg-[#D4AF37]" />
            </div>
          </ScrollReveal>
          <AnimatedText
            text="Let's Talk About Your Project"
            as="h1"
            className="font-[var(--font-heading)] text-[clamp(2.5rem,7vw,6rem)] font-bold text-[#F8F8F8] leading-tight mb-6"
            delay={0.1}
          />
          <ScrollReveal direction="up" delay={0.3}>
            <p className="text-[#9A9A9A] text-lg md:text-xl max-w-xl mx-auto">
              Have a question or ready to start? We respond to all inquiries
              within one business day.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Info cards */}
      <section className="py-8 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {[
              {
                icon: <Phone size={20} className="text-[#D4AF37]" />,
                label: "Phone",
                value: "+1 (555) 123-4567",
                sub: "Mon–Fri, 9am–6pm CST",
                href: "tel:+15551234567",
              },
              {
                icon: <Mail size={20} className="text-[#D4AF37]" />,
                label: "Email",
                value: "info@precisionengravingco.com",
                sub: "Response within 24 hours",
                href: "mailto:info@precisionengravingco.com",
              },
              {
                icon: <MapPin size={20} className="text-[#D4AF37]" />,
                label: "Service Area",
                value: "Nationwide Ship-In",
                sub: "Fully insured returns",
                href: null,
              },
            ].map((item) => (
              <StaggerItem key={item.label}>
                <motion.div
                  className="luxury-card rounded-sm p-6 group hover:border-[#D4AF37]/20 transition-all duration-300"
                  whileHover={{ y: -2 }}
                >
                  <div className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center mb-4 group-hover:border-[#D4AF37]/30 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div className="text-xs text-[#9A9A9A] tracking-widest uppercase mb-1">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-medium text-[#F8F8F8] hover:text-[#D4AF37] transition-colors duration-300 break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <div className="font-medium text-[#F8F8F8]">{item.value}</div>
                  )}
                  <div className="text-sm text-[#9A9A9A] mt-1">{item.sub}</div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Main form + info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Left info */}
            <div className="lg:col-span-2 space-y-10">
              {/* Hours */}
              <ScrollReveal direction="right">
                <div className="luxury-card rounded-sm p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Clock size={18} className="text-[#D4AF37]" />
                    <h3 className="font-[var(--font-heading)] text-base font-semibold text-[#F8F8F8] tracking-wider uppercase">
                      Business Hours
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {[
                      { day: "Monday", hours: "9:00 AM – 6:00 PM" },
                      { day: "Tuesday", hours: "9:00 AM – 6:00 PM" },
                      { day: "Wednesday", hours: "9:00 AM – 6:00 PM" },
                      { day: "Thursday", hours: "9:00 AM – 6:00 PM" },
                      { day: "Friday", hours: "9:00 AM – 6:00 PM" },
                      { day: "Saturday", hours: "10:00 AM – 4:00 PM" },
                      { day: "Sunday", hours: "Closed" },
                    ].map(({ day, hours }) => (
                      <div key={day} className="flex justify-between text-sm border-b border-white/[0.04] pb-3 last:border-0 last:pb-0">
                        <span className="text-[#9A9A9A]">{day}</span>
                        <span className={hours === "Closed" ? "text-[#9A9A9A]" : "text-[#F8F8F8] font-medium"}>
                          {hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Social */}
              <ScrollReveal direction="right" delay={0.15}>
                <div>
                  <h3 className="font-[var(--font-heading)] text-sm font-semibold tracking-widest uppercase text-[#F8F8F8] mb-5">
                    Follow Our Work
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 border border-white/[0.06] rounded-sm hover:border-[#D4AF37]/20 hover:bg-white/[0.02] transition-all duration-300 group"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#9A9A9A] group-hover:text-[#D4AF37] transition-colors flex-shrink-0">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                      </svg>
                      <div>
                        <div className="text-sm text-[#F8F8F8] font-medium">@precisionengravingco</div>
                        <div className="text-xs text-[#9A9A9A]">Latest work and behind-the-scenes</div>
                      </div>
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 border border-white/[0.06] rounded-sm hover:border-[#D4AF37]/20 hover:bg-white/[0.02] transition-all duration-300 group"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#9A9A9A] group-hover:text-[#D4AF37] transition-colors flex-shrink-0">
                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                      </svg>
                      <div>
                        <div className="text-sm text-[#F8F8F8] font-medium">Precision Engraving Co.</div>
                        <div className="text-xs text-[#9A9A9A]">Client photos and announcements</div>
                      </div>
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Map placeholder */}
              <ScrollReveal direction="right" delay={0.2}>
                <div className="luxury-card rounded-sm overflow-hidden">
                  <div
                    className="h-48 flex items-center justify-center relative"
                    style={{
                      background: "linear-gradient(135deg, #0f1a15 0%, #0B0B0B 100%)",
                    }}
                  >
                    <div className="opacity-10 absolute inset-0">
                      <svg viewBox="0 0 400 200" fill="none" className="w-full h-full">
                        {/* Map grid lines */}
                        {[0, 50, 100, 150, 200].map((y) => (
                          <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke="#D4AF37" strokeWidth="0.5" />
                        ))}
                        {[0, 80, 160, 240, 320, 400].map((x) => (
                          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="200" stroke="#D4AF37" strokeWidth="0.5" />
                        ))}
                        <circle cx="200" cy="100" r="15" fill="none" stroke="#D4AF37" strokeWidth="1" />
                      </svg>
                    </div>
                    <div className="relative text-center">
                      <MapPin size={28} className="text-[#D4AF37] mx-auto mb-2" />
                      <p className="text-[#F8F8F8] text-sm font-medium">Nationwide Service</p>
                      <p className="text-[#9A9A9A] text-xs">Ship your item to us</p>
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#D4AF37] tracking-widest uppercase hover:text-[#F5D073] transition-colors"
                    >
                      Get Shipping Address →
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Form */}
            <ScrollReveal direction="left" delay={0.1} className="lg:col-span-3">
              <div className="luxury-card rounded-sm p-8 md:p-10">
                <h2 className="font-[var(--font-heading)] text-2xl font-bold text-[#F8F8F8] mb-2">
                  Send Us a Message
                </h2>
                <p className="text-[#9A9A9A] text-sm mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24
                  business hours.
                </p>

                {submitted ? (
                  <motion.div
                    className="flex flex-col items-center justify-center text-center py-16"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-6">
                      <CheckCircle size={28} className="text-[#D4AF37]" />
                    </div>
                    <h3 className="font-[var(--font-heading)] text-2xl font-bold text-[#F8F8F8] mb-3">
                      Message Received!
                    </h3>
                    <p className="text-[#9A9A9A] max-w-sm">
                      Thank you for reaching out. Our team will respond within
                      24 hours during business hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, name: e.target.value }))
                          }
                          placeholder="John Smith"
                          className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, email: e.target.value }))
                          }
                          placeholder="john@example.com"
                          className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, phone: e.target.value }))
                          }
                          placeholder="+1 (555) 000-0000"
                          className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
                          Service
                        </label>
                        <select
                          value={formState.service}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, service: e.target.value }))
                          }
                          className="w-full premium-input rounded-sm px-4 py-3 text-sm"
                          style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: formState.service ? "#F8F8F8" : "#9A9A9A",
                          }}
                        >
                          <option value="" style={{ background: "#151515" }}>
                            Select...
                          </option>
                          <option value="golf" style={{ background: "#151515" }}>
                            Golf Club Engraving
                          </option>
                          <option value="firearm" style={{ background: "#151515" }}>
                            Firearm Engraving
                          </option>
                          <option value="trophy" style={{ background: "#151515" }}>
                            Trophy & Awards
                          </option>
                          <option value="corporate" style={{ background: "#151515" }}>
                            Corporate Gifts
                          </option>
                          <option value="custom" style={{ background: "#151515" }}>
                            Custom Project
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={6}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, message: e.target.value }))
                        }
                        placeholder="Tell us about your project, questions, or how we can help..."
                        className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40 resize-none"
                      />
                    </div>

                    <MagneticButton
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 py-4 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#F5D073] transition-all duration-300 disabled:opacity-60 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                    >
                      {loading ? (
                        <>
                          <motion.div
                            className="w-4 h-4 border-2 border-[#0B0B0B]/30 border-t-[#0B0B0B] rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight size={16} />
                        </>
                      )}
                    </MagneticButton>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Quote CTA Banner */}
      <section className="py-20 border-t border-white/[0.05]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="relative overflow-hidden rounded-sm border border-[#D4AF37]/15 bg-gradient-to-br from-[#D4AF37]/5 to-transparent p-10 md:p-14 text-center">
              <div className="absolute inset-0 opacity-5">
                <svg viewBox="0 0 600 200" fill="none" className="w-full h-full">
                  <polygon points="300,10 590,90 590,110 300,190 10,110 10,90" stroke="#D4AF37" strokeWidth="1" fill="none" />
                </svg>
              </div>
              <h2 className="font-[var(--font-heading)] text-3xl md:text-4xl font-bold text-[#F8F8F8] mb-4 relative">
                Prefer a structured quote?
              </h2>
              <p className="text-[#9A9A9A] text-lg mb-8 max-w-xl mx-auto relative">
                Use our 5-step quote form for a faster, more detailed response.
              </p>
              <a
                href="/quote"
                className="relative inline-flex items-center gap-3 px-10 py-4 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#F5D073] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              >
                Start Quote Form
                <ArrowRight size={16} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
