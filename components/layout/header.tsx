"use client";

/**
 * Site header — premium sticky navigation with animated dropdowns
 * and a full-screen mobile drawer.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { mainNav, ctaNav } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const closeTimer = useRef<number>(0);

  const isHome = pathname === "/";
  const atTop = !scrolled;
  const transparent = isHome && atTop && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything when navigation completes (deferred one tick)
  useEffect(() => {
    const id = window.setTimeout(() => {
      setMobileOpen(false);
      setOpenMenu(null);
      setMobileSection(null);
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openWithDelay = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const closeWithDelay = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  return (
    <>
      {/* thin scroll progress line */}
      <ScrollLine />

      <header
        className={cn(
          /* premium dark glass — constant while scrolling */
          "fixed inset-x-0 top-0 z-50 bg-[#111111]/60 shadow-[0_8px_30px_rgba(0,0,0,0.22)] ring-1 ring-inset ring-white/10 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          transparent ? "py-4" : "py-2.5",
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            initial={reduced || !isHome ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: reduced ? 0 : 0.15, ease: EASE }}
          >
            <HeaderBrand />
          </motion.div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {mainNav.map((item, idx) => {
              const hasChildren = Boolean(item.children?.length);
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && openWithDelay(item.label)}
                  onMouseLeave={(event) => {
                    const focused = document.activeElement;
                    const keyboardFocusInside = focused instanceof HTMLElement && event.currentTarget.contains(focused) && focused.matches(":focus-visible");
                    if (hasChildren && !keyboardFocusInside) closeWithDelay();
                  }}
                  onFocusCapture={() => window.clearTimeout(closeTimer.current)}
                  onBlur={(event) => {
                    if (hasChildren && !event.currentTarget.contains(event.relatedTarget as Node | null) && !event.currentTarget.matches(":hover")) closeWithDelay();
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && openMenu === item.label) {
                      window.clearTimeout(closeTimer.current);
                      event.currentTarget.querySelector<HTMLAnchorElement>("a")?.focus();
                      setOpenMenu(null);
                    }
                  }}
                >
                  <motion.div
                    initial={reduced || !isHome ? false : { opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: reduced ? 0 : 0.25 + idx * 0.05, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex items-center gap-1 whitespace-nowrap rounded-[6px] px-3 py-2 text-[13px] font-semibold tracking-tight transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-white/10 hover:text-white focus-visible:bg-white/10",
                        active || openMenu === item.label ? "bg-white/[0.08] text-white" : "text-white/85",
                      )}
                      aria-current={pathname === item.href ? "page" : undefined}
                      aria-expanded={hasChildren ? openMenu === item.label : undefined}
                      onFocus={() => hasChildren && openWithDelay(item.label)}
                    >
                      {item.label}
                      {hasChildren && (
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-300",
                            openMenu === item.label && "rotate-180",
                          )}
                        />
                      )}
                      {/* active-page indicator — small red dot to the RIGHT of the item */}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute right-1 top-1/2 h-1.5 w-1.5 rounded-full bg-brand-red transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          active ? "translate-x-0 -translate-y-1/2 opacity-100" : "-translate-x-1 -translate-y-1/2 opacity-0",
                        )}
                      />
                    </Link>
                  </motion.div>

                  {/* The stationary wrapper bridges the gap and keeps alignment independent of animation transforms. */}
                  <AnimatePresence initial={false}>
                    {hasChildren && openMenu === item.label && (
                      <div
                        className={cn(
                          "absolute left-1/2 top-full -translate-x-1/2 pt-3",
                          item.children!.length > 4 ? "w-[min(34rem,84vw)]" : item.children!.some((child) => child.description) ? "w-[min(26rem,84vw)]" : "w-[min(19rem,84vw)]",
                        )}
                      >
                        <motion.div
                          initial={reduced ? false : { opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                          transition={{ duration: reduced ? 0 : 0.3, ease: EASE }}
                          className="overflow-hidden rounded-[6px] border border-line bg-card p-2 shadow-[0_30px_80px_rgba(23,23,23,0.14)]"
                        >
                          <div className={cn("grid gap-1", item.children!.length > 4 ? "grid-cols-2" : "grid-cols-1")}>
                            {item.children!.map((child, ci) => (
                              <motion.div
                                key={child.href}
                                initial={reduced ? false : { opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: reduced ? 0 : 0.24, delay: reduced ? 0 : Math.min(ci * 0.025, 0.1), ease: EASE }}
                              >
                                <Link
                                  href={child.href}
                                  className="group/child relative flex items-start gap-3 rounded-[6px] p-3.5 transition-colors duration-300 hover:bg-surface focus-visible:bg-surface"
                                >
                                  {pathname === child.href && (
                                    <span aria-hidden className="absolute right-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-brand-red" />
                                  )}
                                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-red/15 font-display text-[11px] font-bold text-brand-red-dark transition-colors duration-300 group-hover/child:bg-brand-red group-hover/child:text-white">
                                    {String(ci + 1).padStart(2, "0")}
                                  </span>
                                  <span className="flex-1">
                                    <span className="flex items-center gap-1.5 text-sm font-semibold text-fg">
                                      {child.label}
                                      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover/child:translate-x-0 group-hover/child:opacity-100" />
                                    </span>
                                    {child.description && (
                                      <span className="mt-0.5 block text-xs leading-relaxed text-fg/55">{child.description}</span>
                                    )}
                                  </span>
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* CTA + theme toggle */}
          <div className="flex items-center gap-3">
            <motion.div
              initial={reduced || !isHome ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: reduced ? 0 : 0.5, ease: EASE }}
              className="hidden xl:block"
            >
              <Link
                href={ctaNav.href}
                className={cn(
                  "group/cta mv-fill mv-fill-deep relative inline-flex items-center gap-2 whitespace-nowrap rounded-[6px] px-6 py-3 text-[13px] font-bold tracking-tight",
                  "bg-brand-red text-white",
                )}
              >
                <span className="relative z-10">{ctaNav.label}</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </Link>
            </motion.div>

            <ThemeToggle variant="on-dark" />

            {/* Mobile burger — circular, three lines morph to X */}
            <button
              type="button"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-red xl:hidden",
                "border-brand-red bg-brand-red text-white hover:bg-brand-dark hover:shadow-[0_8px_20px_rgba(227,38,54,0.35)]",
              )}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              <span aria-hidden className="relative flex h-4 w-[18px] flex-col items-center justify-center gap-[5px]">
                <span
                  className={cn(
                    "h-[2px] w-[18px] rounded-full bg-current transition-transform duration-300",
                    mobileOpen && "translate-y-[7px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "h-[2px] w-[18px] rounded-full bg-current transition-all duration-300",
                    mobileOpen && "scale-x-0 opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "h-[2px] w-[18px] rounded-full bg-current transition-transform duration-300",
                    mobileOpen && "-translate-y-[7px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-brand-ink xl:hidden"
          >
            <div className="flex min-h-full flex-col">
              <div className="flex items-center justify-between px-5 py-5">
                <HeaderBrand />
                <div className="flex items-center gap-2">
                  <ThemeToggle variant="on-dark" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-red bg-brand-red text-white transition-all duration-300 hover:scale-105 hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-red"
                  >
                    <span aria-hidden className="relative flex h-4 w-[18px] flex-col items-center justify-center gap-[5px]">
                      <span className="h-[2px] w-[18px] translate-y-[7px] rotate-45 rounded-full bg-current transition-transform duration-300" />
                      <span className="h-[2px] w-[18px] scale-x-0 rounded-full bg-current opacity-0 transition-all duration-300" />
                      <span className="h-[2px] w-[18px] -translate-y-[7px] -rotate-45 rounded-full bg-current transition-transform duration-300" />
                    </span>
                  </button>
                </div>
              </div>

              <nav className="flex-1 px-5 pb-10" aria-label="Mobile navigation">
                {mainNav.map((item, idx) => {
                  const hasChildren = Boolean(item.children?.length);
                  const expanded = mobileSection === item.label;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: reduced ? 0 : 0.08 + idx * 0.055, ease: EASE }}
                      className="border-b border-white/10"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          className="flex flex-1 items-center gap-2.5 py-4 font-display text-2xl font-bold tracking-tight text-white"
                        >
                          {item.label}
                          {/* active-page indicator — to the RIGHT of the item name */}
                          <span
                            aria-hidden
                            className={cn(
                              "h-2 w-2 rounded-full bg-brand-red transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                              active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0",
                            )}
                          />
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={expanded}
                            onClick={() => setMobileSection(expanded ? null : item.label)}
                            className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/15 text-white"
                          >
                            <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", expanded && "rotate-180")} />
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {hasChildren && expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduced ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 pb-4">
                              {item.children!.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-[15px] font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-brand-red"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: reduced ? 0 : 0.5, ease: EASE }}
                  className="mt-8 flex flex-col gap-4"
                >
                  <Link
                    href={ctaNav.href}
                    className="mv-fill mv-fill-deep flex items-center justify-center gap-2 rounded-[6px] bg-brand-red px-7 py-4 text-base font-bold text-white"
                  >
                    {ctaNav.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <div className="flex flex-col gap-1.5 text-sm text-white/60">
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-red">
                      {siteConfig.email}
                    </a>
                    <a href={`tel:${siteConfig.phone}`} className="hover:text-brand-red">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Header brand — the exact approved MV monogram (artwork
 * unchanged, no accompanying text).
 */
function HeaderBrand() {
  return (
    <Link
      href="/"
      aria-label="More Visible — home"
      className="group flex items-center"
    >
      <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6" />
    </Link>
  );
}

/** Hair-thin page progress line at the very top */
function ScrollLine() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? (el.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[55] h-[3px] bg-transparent">
      <div
        className="h-full origin-left bg-brand-red transition-[width] duration-150 ease-linear"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
