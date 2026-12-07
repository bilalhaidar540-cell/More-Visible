"use client";

/**
 * Site header — premium sticky navigation with animated dropdowns
 * and a full-screen mobile drawer.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/logo";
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
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          transparent
            ? "bg-transparent py-4"
            : "border-b border-brand-ink/8 bg-white/92 py-2.5 backdrop-blur-xl shadow-[0_8px_30px_rgba(23,23,23,0.06)]",
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            initial={reduced || !isHome ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: reduced ? 0 : 0.15, ease: EASE }}
          >
            <Logo variant={transparent ? "light" : "dark"} />
          </motion.div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {mainNav.map((item, idx) => {
              const hasChildren = Boolean(item.children?.length);
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && openWithDelay(item.label)}
                  onMouseLeave={() => hasChildren && closeWithDelay()}
                >
                  <motion.div
                    initial={reduced || !isHome ? false : { opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: reduced ? 0 : 0.25 + idx * 0.05, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold tracking-tight transition-colors duration-300",
                        transparent
                          ? "text-white/90 hover:text-white"
                          : active
                            ? "text-brand-ink"
                            : "text-brand-ink/70 hover:text-brand-ink",
                      )}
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
                      {(active || (transparent && item.label === "Home")) && (
                        <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-yellow" />
                      )}
                    </Link>
                  </motion.div>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {hasChildren && openMenu === item.label && (
                      <motion.div
                        initial={reduced ? false : { opacity: 0, y: 14, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduced ? undefined : { opacity: 0, y: 10, scale: 0.985 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="absolute left-1/2 top-full w-[min(46rem,84vw)] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-3xl border border-brand-ink/8 bg-white p-3 shadow-[0_30px_80px_rgba(23,23,23,0.14)]">
                          <div className={cn("grid gap-1", item.children!.length > 4 ? "grid-cols-2" : "grid-cols-1")}>
                            {item.children!.map((child, ci) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="group/child flex items-start gap-3 rounded-2xl p-3.5 transition-colors duration-300 hover:bg-brand-mist"
                              >
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-yellow/15 font-display text-[11px] font-bold text-brand-gold transition-colors duration-300 group-hover/child:bg-brand-yellow group-hover/child:text-brand-ink">
                                  {String(ci + 1).padStart(2, "0")}
                                </span>
                                <span className="flex-1">
                                  <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-ink">
                                    {child.label}
                                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover/child:translate-x-0 group-hover/child:opacity-100" />
                                  </span>
                                  {child.description && (
                                    <span className="mt-0.5 block text-xs leading-relaxed text-brand-ink/55">
                                      {child.description}
                                    </span>
                                  )}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* CTA + location chip */}
          <div className="flex items-center gap-3">
            <motion.div
              initial={reduced || !isHome ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: reduced ? 0 : 0.55, ease: EASE }}
              className="hidden 2xl:block"
            >
              <span
                className={cn(
                  "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
                  transparent ? "bg-white/10 text-white/85" : "bg-brand-mist text-brand-ink/60",
                )}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-yellow opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                </span>
                Pakistan · Serving Worldwide
              </span>
            </motion.div>

            <motion.div
              initial={reduced || !isHome ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: reduced ? 0 : 0.5, ease: EASE }}
              className="hidden lg:block"
            >
              <Link
                href={ctaNav.href}
                className={cn(
                  "group/cta relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-6 py-3 text-[13px] font-bold tracking-tight transition-colors duration-300",
                  transparent
                    ? "bg-brand-yellow text-brand-ink"
                    : "bg-brand-ink text-white hover:text-brand-ink",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-y-0",
                    transparent ? "bg-white" : "bg-brand-yellow",
                  )}
                />
                <span className="relative z-10">{ctaNav.label}</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* Mobile burger */}
            <button
              type="button"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 lg:hidden",
                transparent ? "bg-white/10 text-white" : "bg-brand-mist text-brand-ink",
              )}
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-brand-ink lg:hidden"
          >
            <div className="flex min-h-full flex-col">
              <div className="flex items-center justify-between px-5 py-5">
                <Logo variant="light" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 px-5 pb-10" aria-label="Mobile navigation">
                {mainNav.map((item, idx) => {
                  const hasChildren = Boolean(item.children?.length);
                  const expanded = mobileSection === item.label;
                  return (
                    <motion.div
                      key={item.label}
                      initial={reduced ? false : { opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: reduced ? 0 : 0.08 + idx * 0.055, ease: EASE }}
                      className="border-b border-white/10"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          className="flex-1 py-4 font-display text-2xl font-bold tracking-tight text-white"
                        >
                          {item.label}
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={expanded}
                            onClick={() => setMobileSection(expanded ? null : item.label)}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
                          >
                            <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", expanded && "rotate-180")} />
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {hasChildren && expanded && (
                          <motion.div
                            initial={reduced ? false : { height: 0, opacity: 0 }}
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
                                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-[15px] font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-brand-yellow"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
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
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: reduced ? 0 : 0.5, ease: EASE }}
                  className="mt-8 flex flex-col gap-4"
                >
                  <Link
                    href={ctaNav.href}
                    className="flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-7 py-4 text-base font-bold text-brand-ink"
                  >
                    {ctaNav.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <div className="flex flex-col gap-1.5 text-sm text-white/60">
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-yellow">
                      {siteConfig.email}
                    </a>
                    <a href={`tel:${siteConfig.phone}`} className="hover:text-brand-yellow">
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
        className="h-full origin-left bg-brand-yellow transition-[width] duration-150 ease-linear"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
