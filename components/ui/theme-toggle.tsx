"use client";

/**
 * Light / Dark theme toggle for the navbar.
 * Sun = Day Mode, Moon = Night Mode — the icons crossfade and rotate
 * smoothly when the theme switches (class-driven, hydration-safe).
 * The theme is applied via the `dark` class on <html>, persisted to
 * localStorage ("mv-theme") and pre-applied by the inline script in
 * app/layout.tsx so the correct theme paints first (no flash).
 */
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

function applyTheme(next: "light" | "dark") {
  const root = document.documentElement;
  root.classList.add("theming");
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;
  try {
    localStorage.setItem("mv-theme", next);
  } catch {
    /* storage unavailable — theme still applies for this page */
  }
  window.setTimeout(() => root.classList.remove("theming"), 450);
}

const variantClasses: Record<"default" | "on-dark", string> = {
  default:
    "border-line bg-card text-fg hover:border-brand-red hover:text-brand-red",
  "on-dark": "border-white/25 bg-white/10 text-white hover:border-brand-red hover:text-white",
};

export function ThemeToggle({
  variant = "default",
  className = "",
}: {
  variant?: "default" | "on-dark";
  className?: string;
}) {
  const toggle = () => {
    const isDark = document.documentElement.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2",
        variantClasses[variant],
        className,
      )}
    >
      {/* Sun in Light Mode, Moon in Dark Mode — stacked with a smooth
          rotate + crossfade on switch (CSS-driven, hydration-safe) */}
      <span className="relative block h-[18px] w-[18px]">
        <Sun
          className="absolute inset-0 h-[18px] w-[18px] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rotate-0 opacity-100 dark:-rotate-90 dark:opacity-0"
          aria-hidden
        />
        <Moon
          className="absolute inset-0 h-[18px] w-[18px] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rotate-90 opacity-0 dark:rotate-0 dark:opacity-100"
          aria-hidden
        />
      </span>
    </button>
  );
}
