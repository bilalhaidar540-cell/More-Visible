"use client";

/**
 * Light / Dark theme toggle for the navbar.
 * Sun = Light Mode, Moon = Dark Mode (icon reflects the active theme).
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
  "on-dark":
    "border-white/25 bg-white/10 text-white hover:border-brand-red hover:text-white",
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
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-colors duration-300",
        variantClasses[variant],
        className,
      )}
    >
      {/* Sun in Light Mode, Moon in Dark Mode — CSS-driven, hydration-safe */}
      <Sun className="h-[18px] w-[18px] dark:hidden" aria-hidden />
      <Moon className="hidden h-[18px] w-[18px] dark:block" aria-hidden />
    </button>
  );
}
