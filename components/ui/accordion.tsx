"use client";

/**
 * Interactive FAQ accordion with smooth height animation.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

export interface AccordionItemData {
  question: string;
  answer: string;
}

export function Accordion({
  items,
  theme = "light",
  numbered = true,
  defaultOpen = -1,
}: {
  items: AccordionItemData[];
  theme?: "light" | "dark";
  numbered?: boolean;
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const reduced = useReducedMotion();
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`border-t ${isDark ? "border-white/12" : "border-brand-ink/10"} last:border-b`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-start gap-5 py-6 text-left sm:gap-8 sm:py-7"
            >
              {numbered && (
                <span
                  className={`mt-1 font-display text-sm font-semibold tabular-nums ${
                    isOpen ? "text-brand-yellow" : isDark ? "text-white/40" : "text-brand-ink/35"
                  } transition-colors duration-300`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <span
                className={`flex-1 font-display text-lg font-semibold leading-snug tracking-tight transition-colors duration-300 sm:text-xl ${
                  isOpen
                    ? "text-brand-yellow"
                    : isDark
                      ? "text-white hover:text-white/80"
                      : "text-brand-ink hover:text-brand-ink/75"
                }`}
              >
                {item.question}
              </span>
              <span
                className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen
                    ? "rotate-45 border-brand-yellow bg-brand-yellow text-brand-ink"
                    : isDark
                      ? "border-white/20 text-white"
                      : "border-brand-ink/15 text-brand-ink"
                }`}
              >
                <Plus className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={`max-w-3xl pb-7 pl-0 text-[15px] leading-relaxed sm:pl-[calc(2rem+2rem)] sm:text-base ${
                      isDark ? "text-white/65" : "text-brand-ink/65"
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
