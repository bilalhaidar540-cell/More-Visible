/**
 * Small presentational helpers shared across pages.
 */
import { Info } from "lucide-react";

/** Pill that flags demonstration content wherever it appears */
export function DemoPill({ className = "", label = "Demo content" }: { className?: string; label?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-brand-gold/35 bg-brand-yellow/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-gold ${className}`}
      title="This content is demonstration material. Replace it in /data configuration files."
    >
      <Info className="h-3 w-3" />
      {label}
    </span>
  );
}

/** Yellow highlight chip */
export function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-brand-yellow/15 px-3.5 py-1.5 text-xs font-semibold text-brand-gold ${className}`}
    >
      {children}
    </span>
  );
}
