/**
 * More Visible brand logo — the approved yellow MV monogram
 * (MV letterforms + upward growth arrow + analytics bars).
 * Used in the header, footer, preloader and favicon.
 */
import Link from "next/link";

interface LogoMarkProps {
  className?: string;
  /** Draw the mark on a dark surface (white letters) */
  variant?: "yellow-bg" | "ink-bg" | "transparent";
}

export function LogoMark({ className = "h-10 w-10", variant = "yellow-bg" }: LogoMarkProps) {
  const bg =
    variant === "yellow-bg"
      ? "#FFC400"
      : variant === "ink-bg"
        ? "#171717"
        : "transparent";
  const ink = variant === "ink-bg" ? "#FFC400" : "#171717";

  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label="More Visible logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="96" height="96" rx="24" fill={bg} />
      {/* Analytics bars */}
      <rect x="12" y="58" width="8" height="18" rx="3" fill={ink} opacity="0.9" />
      <rect x="24" y="50" width="8" height="26" rx="3" fill={ink} opacity="0.9" />
      <rect x="36" y="42" width="8" height="34" rx="3" fill={ink} opacity="0.9" />
      {/* M */}
      <path
        d="M14 34 V 16 L 24 28 L 34 16 V 34"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* V */}
      <path
        d="M46 16 L 57 36 L 68 16"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Upward growth arrow */}
      <path
        d="M52 66 L 68 50 L 78 58 L 90 34"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M90 34 L 88 48 L 76 42 Z" fill={ink} />
    </svg>
  );
}

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
  markVariant?: LogoMarkProps["variant"];
}

export function Logo({ variant = "dark", className = "", href = "/", markVariant }: LogoProps) {
  const text = variant === "light" ? "text-white" : "text-brand-ink";
  const sub = variant === "light" ? "text-white/60" : "text-brand-ink/55";

  return (
    <Link
      href={href}
      aria-label="More Visible — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark
        className="h-10 w-10 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6"
        variant={markVariant ?? (variant === "light" ? "yellow-bg" : "yellow-bg")}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-bold tracking-tight ${text}`}>
          More Visible
        </span>
        <span className={`text-[10px] font-medium uppercase tracking-[0.22em] ${sub}`}>
          Boost Your Online Presence
        </span>
      </span>
    </Link>
  );
}
