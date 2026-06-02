"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AnimatedText, AnimatedLabel } from "@/components/shared/AnimatedText";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { ease, duration, springs } from "@/lib/animation";

export function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", service: "", message: "" });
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
    <section className="relative py-32 bg-[#080808]" id="contact">
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)", transformOrigin: "0% 50%" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: ease.out }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <AnimatedLabel text="Get In Touch" className="justify-center mb-6" delay={0} />
          <AnimatedText
            text="Let's Create Something Extraordinary"
            variant="skew"
            className="font-[var(--font-heading)] text-[clamp(2rem,5vw,4rem)] font-bold text-[#F8F8F8] leading-tight max-w-3xl mx-auto"
            delay={0.1}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <ScrollReveal variant="slideRight" className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-[var(--font-heading)] text-xl font-semibold text-[#F8F8F8] mb-6">
                Contact Information
              </h3>
              <div className="space-y-5">
                {[
                  { icon: <Phone size={15} className="text-[#D4AF37]" />, label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
                  { icon: <Mail size={15} className="text-[#D4AF37]" />, label: "Email", value: "info@precisionengravingco.com", href: "mailto:info@precisionengravingco.com" },
                  { icon: <MapPin size={15} className="text-[#D4AF37]" />, label: "Service", value: "Nationwide Ship-In Service", href: null },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="flex items-start gap-4 group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, type: "spring", ...springs.gentle }}
                  >
                    <motion.div
                      className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center flex-shrink-0"
                      whileHover={{ borderColor: "rgba(212,175,55,0.3)", backgroundColor: "rgba(212,175,55,0.05)", scale: 1.05 }}
                      transition={{ type: "spring", ...springs.snappy }}
                    >
                      {item.icon}
                    </motion.div>
                    <div>
                      <div className="text-xs text-[#9A9A9A] tracking-wider uppercase mb-1">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-[#F8F8F8] hover:text-[#D4AF37] transition-colors duration-300 text-sm">
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-[#F8F8F8] text-sm">{item.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hours */}
            <motion.div
              className="p-6 border border-white/[0.06] rounded-sm"
              whileHover={{ borderColor: "rgba(212,175,55,0.12)" }}
              transition={{ duration: duration.normal }}
            >
              <div className="flex items-center gap-3 mb-5">
                <Clock size={15} className="text-[#D4AF37]" />
                <span className="text-xs font-semibold text-[#F8F8F8] tracking-widest uppercase">Business Hours</span>
              </div>
              <div className="space-y-3">
                {[
                  { day: "Mon – Fri", hours: "9:00 AM – 6:00 PM" },
                  { day: "Saturday", hours: "10:00 AM – 4:00 PM" },
                  { day: "Sunday", hours: "Closed" },
                ].map(({ day, hours }) => (
                  <div key={day} className="flex justify-between text-sm border-b border-white/[0.03] pb-2 last:border-0 last:pb-0">
                    <span className="text-[#9A9A9A]">{day}</span>
                    <span className={hours === "Closed" ? "text-[#9A9A9A]" : "text-[#F8F8F8]"}>{hours}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick quote CTA */}
            <motion.div
              className="p-6 rounded-sm border border-[#D4AF37]/15 bg-[#D4AF37]/5"
              whileHover={{ borderColor: "rgba(212,175,55,0.25)", backgroundColor: "rgba(212,175,55,0.07)" }}
              transition={{ duration: duration.normal }}
            >
              <h4 className="font-[var(--font-heading)] text-sm font-semibold text-[#F8F8F8] mb-2">
                Ready to get started?
              </h4>
              <p className="text-[#9A9A9A] text-xs mb-4">Use our step-by-step quote form for faster service.</p>
              <motion.a
                href="/quote"
                className="inline-flex items-center gap-2 text-[#D4AF37] text-xs tracking-widest uppercase font-medium"
                whileHover="hover"
              >
                <span>Get a Quote</span>
                <motion.span variants={{ hover: { x: 4 } }} transition={{ type: "spring", ...springs.crisp }}>
                  <ArrowRight size={13} />
                </motion.span>
              </motion.a>
            </motion.div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal variant="slideLeft" delay={0.1} className="lg:col-span-3">
            <div className="luxury-card rounded-sm p-8 md:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center text-center py-12"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", ...springs.default }}
                  >
                    <motion.div
                      className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-6"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.1 }}
                    >
                      <CheckCircle size={28} className="text-[#D4AF37]" />
                    </motion.div>
                    <motion.h3
                      className="font-[var(--font-heading)] text-2xl font-bold text-[#F8F8F8] mb-3"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      Message Received!
                    </motion.h3>
                    <motion.p
                      className="text-[#9A9A9A] max-w-sm text-sm"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      Our team will respond within 24 hours during business hours.
                    </motion.p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: duration.normal }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <PremiumInput label="Full Name *" type="text" required value={formState.name} onChange={(v) => setFormState((p) => ({ ...p, name: v }))} placeholder="John Smith" />
                      <PremiumInput label="Email Address *" type="email" required value={formState.email} onChange={(v) => setFormState((p) => ({ ...p, email: v }))} placeholder="john@example.com" />
                    </div>

                    <div>
                      <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">Service</label>
                      <select
                        value={formState.service}
                        onChange={(e) => setFormState((p) => ({ ...p, service: e.target.value }))}
                        className="w-full premium-input rounded-sm px-4 py-3 text-sm"
                        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: formState.service ? "#F8F8F8" : "#9A9A9A" }}
                      >
                        <option value="" style={{ background: "#151515" }}>Select a service...</option>
                        {["Golf Club Engraving", "Firearm Component Engraving", "Trophy & Award Engraving", "Corporate Gifts", "Custom CNC/Laser Project"].map((s) => (
                          <option key={s} value={s.toLowerCase().replace(/\s+/g, "-")} style={{ background: "#151515" }}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">Message *</label>
                      <motion.textarea
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                        placeholder="Tell us about your project — the item, your design vision, timeline, and any special requirements..."
                        className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40 resize-none"
                        whileFocus={{ borderColor: "rgba(212,175,55,0.4)" }}
                      />
                    </div>

                    <MagneticButton
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 py-4 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#F5D073] transition-colors duration-300 disabled:opacity-60 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                    >
                      {loading ? (
                        <>
                          <motion.div
                            className="w-4 h-4 border-2 border-[#0B0B0B]/30 border-t-[#0B0B0B] rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight size={15} />
                        </>
                      )}
                    </MagneticButton>

                    <p className="text-xs text-[#9A9A9A] text-center">
                      We typically respond within 24 business hours.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function PremiumInput({
  label,
  type,
  required,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  type: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">{label}</label>
      <motion.div
        className="relative rounded-sm overflow-hidden"
        animate={{
          boxShadow: focused ? "0 0 0 2px rgba(212,175,55,0.2)" : "none",
        }}
        transition={{ duration: duration.fast }}
      >
        <input
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40 relative z-10"
        />
        {/* Focus glow line */}
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-[#D4AF37]"
          animate={{ scaleX: focused ? 1 : 0 }}
          initial={{ scaleX: 0, originX: 0.5 }}
          transition={{ duration: 0.3, ease: ease.out }}
          style={{ right: 0 }}
        />
      </motion.div>
    </div>
  );
}
