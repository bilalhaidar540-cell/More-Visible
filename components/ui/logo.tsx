/**
 * More Visible brand logo — the exact approved MV monogram
 * (MV letterforms + upward growth arrow + analytics bars,
 * yellow tile with dark marks). Source of truth:
 * `public/logos/logo.svg` — the artwork is used unchanged
 * everywhere (header, footer, preloader, intro, favicon).
 */
import Link from "next/link";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className = "h-10 w-10" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label="More Visible logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="96" height="96" rx="24" fill="#FFC400" />
      {/* Analytics bars */}
      <rect x="12" y="58" width="8" height="18" rx="3" fill="#171717" opacity="0.9" />
      <rect x="24" y="50" width="8" height="26" rx="3" fill="#171717" opacity="0.9" />
      <rect x="36" y="42" width="8" height="34" rx="3" fill="#171717" opacity="0.9" />
      {/* M */}
      <path
        d="M14 34 V 16 L 24 28 L 34 16 V 34"
        fill="none"
        stroke="#171717"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* V */}
      <path
        d="M46 16 L 57 36 L 68 16"
        fill="none"
        stroke="#171717"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Upward growth arrow */}
      <path
        d="M52 66 L 68 50 L 78 58 L 90 34"
        fill="none"
        stroke="#171717"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M90 34 L 88 48 L 76 42 Z" fill="#171717" />
    </svg>
  );
}

/** The full approved lockup: MV monogram + brand name + tagline. */
export function LogoLockup({
  className = "",
  markClassName = "h-10 w-10",
  textClassName = "text-lg",
  subClassName = "text-[10px]",
}: {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  subClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className={`${markClassName} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight text-fg ${textClassName}`}>
          More Visible
        </span>
        <span className={`mt-1 font-medium uppercase tracking-[0.22em] text-muted ${subClassName}`}>
          Boost Your Online Presence
        </span>
      </span>
    </span>
  );
}

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
}

export function Logo({ variant = "dark", className = "", href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="More Visible — home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            variant === "light" ? "text-white" : "text-fg"
          }`}
        >
          More Visible
        </span>
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.22em] ${
            variant === "light" ? "text-white/60" : "text-muted"
          }`}
        >
          Boost Your Online Presence
        </span>
      </span>
    </Link>
  );
}
