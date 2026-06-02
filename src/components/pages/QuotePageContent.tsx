"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Upload, CheckCircle, X } from "lucide-react";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { MagneticButton } from "@/components/shared/MagneticButton";

const services = [
  { id: "golf", label: "Golf Club Engraving", description: "Putters, wedges, irons", icon: "⛳" },
  { id: "firearm", label: "Firearm Component", description: "Slides, frames, barrels", icon: "🎯" },
  { id: "trophy", label: "Trophy & Awards", description: "Trophies, plaques, medallions", icon: "🏆" },
  { id: "corporate", label: "Corporate Gifts", description: "Bulk branded gifts", icon: "💼" },
  { id: "custom", label: "Custom Project", description: "Any metal surface", icon: "✦" },
];

const steps = [
  { number: 1, label: "Service" },
  { number: 2, label: "Photos" },
  { number: 3, label: "Details" },
  { number: 4, label: "Contact" },
  { number: 5, label: "Review" },
];

interface FormData {
  service: string;
  photos: File[];
  projectDetails: string;
  timeline: string;
  budget: string;
  quantity: string;
  designDescription: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  howHeard: string;
}

const defaultForm: FormData = {
  service: "",
  photos: [],
  projectDetails: "",
  timeline: "",
  budget: "",
  quantity: "1",
  designDescription: "",
  name: "",
  email: "",
  phone: "",
  company: "",
  howHeard: "",
};

export function QuotePageContent() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(defaultForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const updateForm = (updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep((s) => s + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setSubmitted(true);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return formData.service !== "";
      case 2: return true;
      case 3: return formData.projectDetails.length >= 20 && formData.timeline !== "";
      case 4: return formData.name !== "" && formData.email !== "" && formData.email.includes("@");
      case 5: return true;
      default: return false;
    }
  };

  if (submitted) {
    return <SuccessScreen />;
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Header */}
      <section className="relative pt-36 pb-10 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <ScrollReveal direction="up">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-medium">Free Quote</span>
              <div className="h-px w-8 bg-[#D4AF37]" />
            </div>
          </ScrollReveal>
          <AnimatedText
            text="Start Your Project"
            as="h1"
            className="font-[var(--font-heading)] text-[clamp(2.5rem,7vw,5rem)] font-bold text-[#F8F8F8] leading-tight mb-4"
            delay={0.1}
          />
          <ScrollReveal direction="up" delay={0.25}>
            <p className="text-[#9A9A9A] text-lg mb-8">
              Five simple steps. Zero obligation. Response within 24 hours.
            </p>
          </ScrollReveal>
          {/* Trust micro-strip */}
          <ScrollReveal direction="up" delay={0.35}>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#9A9A9A]">
              {[
                { dot: "#7CB87C", text: "Free digital proof before we begin" },
                { dot: "#7CB87C", text: "100% satisfaction or full refund" },
                { dot: "#7CB87C", text: "Insured return shipping" },
                { dot: "#7CB87C", text: "Quotes in < 24 hours" },
              ].map((item) => (
                <span key={item.text} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.dot }} />
                  {item.text}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Progress bar */}
      <section className="sticky top-16 z-20 bg-[#0B0B0B]/90 backdrop-blur-xl border-b border-white/[0.05] py-5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between relative">
            {/* Background line */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2 hidden sm:block" />
            {/* Progress line */}
            <motion.div
              className="absolute top-1/2 left-0 h-px bg-[#D4AF37] -translate-y-1/2 hidden sm:block"
              animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />

            {steps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center gap-1.5 cursor-pointer group"
                onClick={() => step.number <= currentStep && setCurrentStep(step.number)}
              >
                <motion.div
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 z-10 ${
                    step.number < currentStep
                      ? "bg-[#D4AF37] border-[#D4AF37] text-[#0B0B0B]"
                      : step.number === currentStep
                      ? "border-[#D4AF37] text-[#D4AF37] bg-[#0B0B0B]"
                      : "border-white/20 text-[#9A9A9A] bg-[#0B0B0B]"
                  }`}
                  animate={step.number === currentStep ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {step.number < currentStep ? <Check size={14} /> : step.number}
                </motion.div>
                <span className={`text-xs tracking-wider uppercase hidden sm:block ${step.number === currentStep ? "text-[#D4AF37]" : "text-[#9A9A9A]"}`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {currentStep === 1 && (
                <Step1 formData={formData} updateForm={updateForm} />
              )}
              {currentStep === 2 && (
                <Step2
                  formData={formData}
                  updateForm={updateForm}
                  dragOver={dragOver}
                  setDragOver={setDragOver}
                />
              )}
              {currentStep === 3 && (
                <Step3 formData={formData} updateForm={updateForm} />
              )}
              {currentStep === 4 && (
                <Step4 formData={formData} updateForm={updateForm} />
              )}
              {currentStep === 5 && (
                <Step5 formData={formData} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-8 border-t border-white/[0.06]">
            <button
              onClick={handleBack}
              className={`flex items-center gap-2 px-6 py-3 text-sm tracking-widest uppercase font-medium border border-white/10 rounded-sm hover:border-white/20 text-[#9A9A9A] hover:text-[#F8F8F8] transition-all duration-300 ${
                currentStep === 1 ? "opacity-0 pointer-events-none" : ""
              }`}
            >
              <ArrowLeft size={14} />
              Back
            </button>

            {currentStep < 5 ? (
              <MagneticButton
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex items-center gap-2 px-8 py-3 text-sm tracking-widest uppercase font-semibold bg-[#D4AF37] text-[#0B0B0B] rounded-sm hover:bg-[#F5D073] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-[0_0_25px_rgba(212,175,55,0.3)]"
              >
                Continue
                <ArrowRight size={14} />
              </MagneticButton>
            ) : (
              <MagneticButton
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 px-8 py-3 text-sm tracking-widest uppercase font-semibold bg-[#D4AF37] text-[#0B0B0B] rounded-sm hover:bg-[#F5D073] transition-all duration-300 disabled:opacity-60 hover:shadow-[0_0_25px_rgba(212,175,55,0.3)]"
              >
                {loading ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-[#0B0B0B]/30 border-t-[#0B0B0B] rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Quote Request
                    <ArrowRight size={14} />
                  </>
                )}
              </MagneticButton>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-10">
      <h2 className="font-[var(--font-heading)] text-2xl md:text-3xl font-bold text-[#F8F8F8] mb-2">
        {title}
      </h2>
      <p className="text-[#9A9A9A]">{subtitle}</p>
    </div>
  );
}

function Step1({ formData, updateForm }: { formData: FormData; updateForm: (u: Partial<FormData>) => void }) {
  return (
    <div>
      <StepHeader
        title="What do you need engraved?"
        subtitle="Select the service that best describes your project."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <motion.button
            key={service.id}
            onClick={() => updateForm({ service: service.id })}
            className={`relative p-6 rounded-sm border text-left transition-all duration-300 group ${
              formData.service === service.id
                ? "border-[#D4AF37]/50 bg-[#D4AF37]/5"
                : "border-white/[0.08] hover:border-white/[0.15] bg-white/[0.02] hover:bg-white/[0.03]"
            }`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
          >
            {formData.service === service.id && (
              <motion.div
                className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#D4AF37] flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Check size={10} className="text-[#0B0B0B]" />
              </motion.div>
            )}
            <div className="text-2xl mb-3">{service.icon}</div>
            <h3 className={`font-semibold mb-1 transition-colors duration-300 ${formData.service === service.id ? "text-[#D4AF37]" : "text-[#F8F8F8] group-hover:text-[#D4AF37]"}`}>
              {service.label}
            </h3>
            <p className="text-[#9A9A9A] text-sm">{service.description}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function Step2({
  formData,
  updateForm,
  dragOver,
  setDragOver,
}: {
  formData: FormData;
  updateForm: (u: Partial<FormData>) => void;
  dragOver: boolean;
  setDragOver: (v: boolean) => void;
}) {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
    updateForm({ photos: [...formData.photos, ...files].slice(0, 5) });
  };

  const removePhoto = (index: number) => {
    updateForm({ photos: formData.photos.filter((_, i) => i !== index) });
  };

  return (
    <div>
      <StepHeader
        title="Upload reference photos"
        subtitle="Share images of the item you want engraved, and any design references. Up to 5 files."
      />

      {/* Drop zone */}
      <div
        className={`relative border-2 border-dashed rounded-sm p-12 text-center transition-all duration-300 ${
          dragOver
            ? "border-[#D4AF37] bg-[#D4AF37]/5"
            : "border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <Upload size={32} className="mx-auto mb-4 text-[#D4AF37]" />
        <h3 className="text-[#F8F8F8] font-medium mb-2">
          Drag & drop your photos here
        </h3>
        <p className="text-[#9A9A9A] text-sm mb-6">
          PNG, JPG, GIF up to 10MB each
        </p>
        <label className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 border border-[#D4AF37]/30 text-[#D4AF37] text-sm tracking-widest uppercase font-medium rounded-sm hover:bg-[#D4AF37]/10 transition-colors duration-300">
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              updateForm({ photos: [...formData.photos, ...files].slice(0, 5) });
            }}
          />
          Browse Files
        </label>
      </div>

      {/* Uploaded files */}
      {formData.photos.length > 0 && (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {formData.photos.map((file, i) => (
            <motion.div
              key={i}
              className="relative group aspect-square rounded-sm overflow-hidden border border-white/10 bg-white/[0.02]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs text-[#9A9A9A] text-center px-2 truncate">
                  {file.name}
                </span>
              </div>
              <button
                onClick={() => removePhoto(i)}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={10} className="text-white" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      <p className="mt-4 text-[#9A9A9A] text-sm">
        Don&apos;t have photos yet? No problem — you can skip this step and we&apos;ll
        request them after your quote submission.
      </p>
    </div>
  );
}

function Step3({ formData, updateForm }: { formData: FormData; updateForm: (u: Partial<FormData>) => void }) {
  return (
    <div>
      <StepHeader
        title="Tell us about your project"
        subtitle="The more detail you provide, the more accurate your quote will be."
      />
      <div className="space-y-6">
        <div>
          <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
            Project Description *
          </label>
          <textarea
            rows={5}
            value={formData.projectDetails}
            onChange={(e) => updateForm({ projectDetails: e.target.value })}
            placeholder="Describe the item you want engraved, the design you want, any specific text, fonts, or artwork. Include dimensions if known..."
            className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40 resize-none"
          />
          <div className="text-xs text-[#9A9A9A] mt-1 text-right">
            {formData.projectDetails.length} / min. 20 chars
          </div>
        </div>

        <div>
          <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
            Design Details / Text to Engrave
          </label>
          <textarea
            rows={3}
            value={formData.designDescription}
            onChange={(e) => updateForm({ designDescription: e.target.value })}
            placeholder="e.g., 'Family crest SVG (attached), initials J.W.S. beneath in script, add golf ball and pin motif in background...'"
            className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              value={formData.quantity}
              onChange={(e) => updateForm({ quantity: e.target.value })}
              className="w-full premium-input rounded-sm px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
              Timeline Needed *
            </label>
            <select
              value={formData.timeline}
              onChange={(e) => updateForm({ timeline: e.target.value })}
              className="w-full premium-input rounded-sm px-4 py-3 text-sm"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: formData.timeline ? "#F8F8F8" : "#9A9A9A" }}
            >
              <option value="" style={{ background: "#151515" }}>Select...</option>
              <option value="rush" style={{ background: "#151515" }}>Rush (3–5 days)</option>
              <option value="standard" style={{ background: "#151515" }}>Standard (7–14 days)</option>
              <option value="flexible" style={{ background: "#151515" }}>Flexible (2–4 weeks)</option>
              <option value="project" style={{ background: "#151515" }}>Large Project (discuss)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
              Budget Range
            </label>
            <select
              value={formData.budget}
              onChange={(e) => updateForm({ budget: e.target.value })}
              className="w-full premium-input rounded-sm px-4 py-3 text-sm"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: formData.budget ? "#F8F8F8" : "#9A9A9A" }}
            >
              <option value="" style={{ background: "#151515" }}>Select...</option>
              <option value="under100" style={{ background: "#151515" }}>Under $100</option>
              <option value="100-300" style={{ background: "#151515" }}>$100 – $300</option>
              <option value="300-600" style={{ background: "#151515" }}>$300 – $600</option>
              <option value="600-1000" style={{ background: "#151515" }}>$600 – $1,000</option>
              <option value="1000plus" style={{ background: "#151515" }}>$1,000+</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step4({ formData, updateForm }: { formData: FormData; updateForm: (u: Partial<FormData>) => void }) {
  return (
    <div>
      <StepHeader
        title="Your contact information"
        subtitle="We'll use these details to send your quote and discuss your project."
      />
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => updateForm({ name: e.target.value })}
              placeholder="John Smith"
              className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40"
            />
          </div>
          <div>
            <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => updateForm({ email: e.target.value })}
              placeholder="john@example.com"
              className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => updateForm({ phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
              className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40"
            />
          </div>
          <div>
            <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
              Company / Organization
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => updateForm({ company: e.target.value })}
              placeholder="Optional"
              className="w-full premium-input rounded-sm px-4 py-3 text-sm placeholder-[#9A9A9A]/40"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-[#9A9A9A] tracking-widest uppercase mb-2">
            How Did You Hear About Us?
          </label>
          <select
            value={formData.howHeard}
            onChange={(e) => updateForm({ howHeard: e.target.value })}
            className="w-full premium-input rounded-sm px-4 py-3 text-sm"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: formData.howHeard ? "#F8F8F8" : "#9A9A9A" }}
          >
            <option value="" style={{ background: "#151515" }}>Select...</option>
            <option value="google" style={{ background: "#151515" }}>Google Search</option>
            <option value="instagram" style={{ background: "#151515" }}>Instagram</option>
            <option value="referral" style={{ background: "#151515" }}>Friend / Referral</option>
            <option value="facebook" style={{ background: "#151515" }}>Facebook</option>
            <option value="golf-shop" style={{ background: "#151515" }}>Golf Shop</option>
            <option value="other" style={{ background: "#151515" }}>Other</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function Step5({ formData }: { formData: FormData }) {
  const serviceLabel = services.find((s) => s.id === formData.service)?.label || formData.service;

  return (
    <div>
      <StepHeader
        title="Review your quote request"
        subtitle="Everything look correct? Submit when ready."
      />

      <div className="space-y-4">
        <ReviewBlock label="Service" value={serviceLabel} />
        <ReviewBlock label="Photos" value={formData.photos.length > 0 ? `${formData.photos.length} file(s) attached` : "None attached"} />
        <ReviewBlock label="Project Details" value={formData.projectDetails || "—"} multiline />
        <ReviewBlock label="Design Description" value={formData.designDescription || "—"} multiline />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ReviewBlock label="Quantity" value={formData.quantity || "1"} />
          <ReviewBlock label="Timeline" value={formData.timeline || "—"} />
          <ReviewBlock label="Budget" value={formData.budget || "—"} />
        </div>

        <div className="h-px bg-white/[0.05]" />

        <ReviewBlock label="Name" value={formData.name} />
        <ReviewBlock label="Email" value={formData.email} />
        {formData.phone && <ReviewBlock label="Phone" value={formData.phone} />}
        {formData.company && <ReviewBlock label="Company" value={formData.company} />}
      </div>

      <div className="mt-8 p-5 bg-[#D4AF37]/5 border border-[#D4AF37]/15 rounded-sm">
        <p className="text-sm text-[#9A9A9A] leading-relaxed">
          By submitting this form, you agree to be contacted by Precision Engraving Co. regarding your
          project. We respect your privacy and will never share your information.
        </p>
      </div>
    </div>
  );
}

function ReviewBlock({ label, value, multiline = false }: { label: string; value: string; multiline?: boolean }) {
  return (
    <div className="p-4 bg-white/[0.02] border border-white/[0.06] rounded-sm">
      <div className="text-xs text-[#9A9A9A] tracking-widest uppercase mb-1">{label}</div>
      <div className={`text-sm text-[#F8F8F8] ${multiline ? "whitespace-pre-wrap" : ""}`}>
        {value || "—"}
      </div>
    </div>
  );
}

function SuccessScreen() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center px-6">
      <motion.div
        className="max-w-xl w-full text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Icon */}
        <motion.div
          className="w-24 h-24 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <CheckCircle size={40} className="text-[#D4AF37]" />
        </motion.div>

        <h1 className="font-[var(--font-heading)] text-4xl font-bold text-[#F8F8F8] mb-4">
          Quote Request Submitted!
        </h1>
        <p className="text-[#9A9A9A] text-lg mb-8">
          Thank you for your project inquiry. Our team will review your details and send a personalized quote within 24 business hours.
        </p>

        <div className="luxury-card rounded-sm p-6 text-left mb-8">
          <h3 className="text-[#D4AF37] text-xs tracking-widest uppercase font-medium mb-4">
            What Happens Next
          </h3>
          <ol className="space-y-3">
            {[
              "Our team reviews your project details",
              "We prepare a detailed quote with design recommendations",
              "You receive the quote via email within 24 hours",
              "Approve and proceed — or request changes at no cost",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#9A9A9A]">
                <span className="w-5 h-5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] text-xs flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/"
            className="px-8 py-3 border border-white/15 text-[#F8F8F8] text-sm tracking-widest uppercase font-medium rounded-sm hover:border-white/30 transition-colors"
          >
            Back to Home
          </a>
          <a
            href="/gallery"
            className="px-8 py-3 bg-[#D4AF37] text-[#0B0B0B] text-sm tracking-widest uppercase font-semibold rounded-sm hover:bg-[#F5D073] transition-colors"
          >
            View Our Gallery
          </a>
        </div>
      </motion.div>
    </div>
  );
}
