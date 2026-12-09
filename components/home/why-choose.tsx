"use client";

/**
 * "Why Choose More Visible" — numbered expandable value rows.
 */
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoPill } from "@/components/ui/badges";
import { LogoMark } from "@/components/ui/logo";

const reasons = [
  {
    num: "01",
    title: "Experience That Guides Better Decisions",
    short: "Senior judgment across industries and channels",
    body: "A decade of combined experience across SEO, paid media, creative and web gives us a clear read on different industries, audiences and business goals. We use that perspective to choose the right channels, reduce wasted effort and keep every plan focused on growth.",
  },
  {
    num: "02",
    title: "One Team With One Clear Direction",
    short: "Strategy, creative, media and tech under one roof",
    body: "Our services connect strategy, creative work, campaigns, websites and reporting into a single program. Your audience gets a consistent experience, and every part of the work moves toward the same commercial goal — no agency silos, no finger-pointing.",
  },
  {
    num: "03",
    title: "Platform Expertise You Can Verify",
    short: "Certified specialists across Google, Meta and beyond",
    body: "Our specialists hold current certifications across Google Ads, Meta, HubSpot and analytics platforms. That recognised expertise shows up in cleaner account structures, smarter budget decisions and faster reactions when platforms change.",
  },
  {
    num: "04",
    title: "Reporting Connected to Business Goals",
    short: "Enquiries, sales and ROI — not vanity metrics",
    body: "We track the results that matter to your business: enquiries, sales, conversions, cost per lead and return on ad spend. Clear reports show what is performing, what needs attention and where the budget can work harder.",
  },
];

export function WhyChoose() {
  const [open, setOpen] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-card py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* left */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Why More Visible"
              title="Why Businesses Choose Us as Their *Growth Partner*"
              description="Four principles shape every engagement — and every result."
            />
            <div className="mt-8">
              <DemoPill />
            </div>
            {/* The approved monogram already contains the upward growth arrow. */}
            <div aria-hidden="true" className="mv-growth-emblem group mt-10 relative flex h-40 w-40 items-center justify-center rounded-full">
              <span className="mv-growth-ring absolute inset-0 rounded-full" />
              <div className="relative isolate m-[4px] flex h-[calc(100%-8px)] w-[calc(100%-8px)] items-center justify-center overflow-hidden rounded-full bg-brand-ink">
                <LogoMark className="h-36 w-36 shrink-0 mix-blend-screen transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none" />
                <span className="absolute bottom-4 font-display text-[9px] font-bold uppercase tracking-[0.16em] text-white">More Visible</span>
              </div>
            </div>
          </div>

          {/* right — rows */}
          <div className="flex flex-col">
            {reasons.map((reason, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={reason.num}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`border-t border-line last:border-b ${
                    isOpen ? "bg-surface/70" : ""
                  } rounded-2xl transition-colors duration-500`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-6 p-6 text-left sm:p-8"
                  >
                    <span
                      className={`font-display text-lg font-bold tabular-nums transition-colors duration-300 ${
                        isOpen ? "text-brand-red" : "text-fg/25"
                      }`}
                    >
                      {reason.num}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-xl font-bold leading-snug tracking-tight text-fg sm:text-2xl">
                        {reason.title}
                      </span>
                      <span className="mt-1.5 block text-sm text-fg/50">{reason.short}</span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? "rotate-45 border-brand-red bg-brand-red text-white"
                          : "border-line text-fg"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl px-6 pb-8 pl-[4.1rem] text-[15px] leading-relaxed text-fg/65 sm:px-8">
                          {reason.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
