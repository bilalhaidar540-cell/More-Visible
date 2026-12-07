"use client";

/**
 * Animated button with liquid-fill hover effect.
 * Modern rectangular shape with slightly rounded corners (6px).
 * Renders as Next.js Link for internal hrefs, anchor for external.
 */
import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "dark" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: ReactNode;
  onClick?: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  ariaLabel?: string;
  external?: boolean;
}

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[6px] font-semibold tracking-tight transition-colors duration-300 will-change-transform";

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-[15px]",
  lg: "px-9 py-4 text-base",
};

const variants: Record<Variant, string> = {
  primary: "bg-brand-red text-white hover:text-white",
  dark: "bg-fg text-bg hover:text-bg",
  outline: "border-2 border-fg text-fg hover:text-bg",
  "outline-light": "border-2 border-white/30 text-white hover:text-brand-red",
  ghost: "text-fg hover:text-white",
};

/** The fill colour the text switches to against on hover */
const fillMap: Record<Variant, string> = {
  primary: "bg-brand-red-dark",
  dark: "bg-brand-red",
  outline: "bg-fg",
  "outline-light": "bg-card",
  ghost: "bg-brand-red",
};

const textHoverMap: Record<Variant, string> = {
  primary: "group-hover/btn:text-white",
  dark: "group-hover/btn:text-white",
  outline: "group-hover/btn:text-white",
  "outline-light": "group-hover/btn:text-brand-red",
  ghost: "group-hover/btn:text-white",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
  external = false,
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${textHoverMap[variant]} ${className}`;

  const inner = (
    <>
      {/* liquid fill */}
      <span
        aria-hidden
        className={`absolute inset-0 ${fillMap[variant]} translate-y-full rounded-[6px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-y-0`}
      />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon}
      </span>
    </>
  );

  if (href && !disabled) {
    const isExternal = external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${classes} disabled:opacity-50`} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

/** Simple animated arrow used inside CTAs */
export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`${className} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1`}
      aria-hidden
    >
      <path d="M2 8h11M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
