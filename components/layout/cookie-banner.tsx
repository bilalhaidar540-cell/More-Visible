"use client";

/**
 * Lightweight cookie notice — stores consent locally.
 */
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";

const KEY = "mv-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const t = window.setTimeout(() => setVisible(true), 2600);
        return () => window.clearTimeout(t);
      }
    } catch {
      /* storage unavailable — skip banner */
    }
  }, []);

  const decide = (value: "accepted" | "rejected") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          role="region"
          aria-label="Cookie notice"
          className="fixed bottom-5 left-5 right-5 z-[70] mx-auto max-w-lg rounded-2xl border border-brand-ink/10 bg-white p-5 shadow-[0_24px_60px_rgba(23,23,23,0.18)] sm:left-auto sm:right-6 sm:mx-0"
        >
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-yellow/15 text-brand-gold">
              <Cookie className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-brand-ink">Cookies</p>
              <p className="mt-1 text-xs leading-relaxed text-brand-ink/60">
                We use cookies to analyse site usage and improve your experience. You can accept
                or reject non-essential cookies.
              </p>
              <div className="mt-3.5 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => decide("rejected")}
                  className="rounded-full border border-brand-ink/12 px-5 py-2 text-xs font-semibold text-brand-ink/70 transition-colors hover:border-brand-ink/30"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => decide("accepted")}
                  className="rounded-full bg-brand-ink px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-gold hover:text-brand-ink"
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
