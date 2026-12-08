/**
 * More Visible brand logo — the exact approved MV monogram
 * (silver M + red V growth arrow + red swoosh + analytics bars on
 * black). Source of truth: `public/logos/mv-monogram.png` — the
 * uploaded artwork is used unchanged everywhere (header, footer,
 * intro stage, favicon). No text, tagline or extra elements.
 */
import Link from "next/link";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className = "h-10 w-10" }: LogoMarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logos/mv-monogram.png"
      alt="More Visible logo"
      width={1024}
      height={1024}
      draggable={false}
      className={`rounded-[4px] object-contain ${className}`}
    />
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
