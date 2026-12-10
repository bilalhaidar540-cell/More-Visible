"use client";

/**
 * Comprehensive site footer — adapts to Light/Dark theme with
 * red accents, full navigation columns, contact block and legal bar.
 */
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  LinkedinIcon,
  XIcon,
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons";
import { Logo } from "@/components/ui/logo";
import { footerNav, ctaNav } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { Marquee } from "@/components/ui/marquee";

const socials = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: LinkedinIcon },
  { label: "X", href: siteConfig.socials.x, icon: XIcon },
  { label: "Facebook", href: siteConfig.socials.facebook, icon: FacebookIcon },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: InstagramIcon },
  { label: "YouTube", href: siteConfig.socials.youtube, icon: YoutubeIcon },
];

const emptySubscribe = () => () => {};

/** Resolve the current year on the client without a stale prerendered value. */
function useCurrentYear(): number | null {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => null,
  );
}

export function Footer() {
  const year = useCurrentYear();

  return (
    <footer className="relative overflow-hidden bg-surface text-fg">
      {/* decorative glow */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-brand-red/10 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -left-20 bottom-0 h-[380px] w-[380px] rounded-full bg-brand-red-dark/8 blur-[120px]" />

      {/* marquee strip */}
      <div className="border-y border-line py-5">
        <Marquee
          items={[
            "More Visible",
            "Boost Your Online Presence",
            "SEO Services",
            "Web Development",
            "Graphic Designing",
            "Video Editing",
            "Let's Grow Together",
          ]}
          separator={<span className="text-brand-red text-lg">✦</span>}
          className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-muted"
        />
      </div>

      {/* top CTA */}
      <div className="container-x grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-brand-red">
            <span className="h-px w-8 bg-brand-red" />
            Let&apos;s talk
          </p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.02] tracking-tight">
            Ready to become
            <br />
            <span className="text-brand-red">more visible?</span>
          </h2>
          <p className="mt-5 max-w-md text-muted">
            Book a free consultation with our strategists. We&apos;ll review your digital
            presence and show you where the growth is hiding.
          </p>
          <Link
            href={ctaNav.href}
            data-magnetic className="mv-fill mv-fill-deep group/cta mt-8 inline-flex items-center gap-2.5 rounded-[6px] bg-brand-red px-8 py-4 text-base font-bold text-white transition-transform duration-300 hover:-translate-y-1"
          >
            {ctaNav.label}
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1" />
          </Link>
        </div>

        {/* contact block */}
        <div className="flex flex-col gap-4 self-end rounded-[6px] border border-line bg-card p-7">
          <a
            href={`mailto:${siteConfig.email}`}
            className="group flex items-center gap-3.5 text-fg/85 transition-colors hover:text-brand-red"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red/12 text-brand-red">
              <Mail className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold">{siteConfig.email}</span>
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="group flex items-center gap-3.5 text-fg/85 transition-colors hover:text-brand-red"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red/12 text-brand-red">
              <Phone className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold">{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 text-fg/85 transition-colors hover:text-brand-red"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red/12 text-brand-red">
              <MessageCircle className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold">WhatsApp Us</span>
          </a>
          <a
            href={siteConfig.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3.5 text-fg/85 transition-colors hover:text-brand-red"
          >
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red/12 text-brand-red">
              <MapPin className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold leading-relaxed">
              {siteConfig.address.line1}, {siteConfig.address.line2}
              <br />
              {siteConfig.address.city}, {siteConfig.address.country}
            </span>
          </a>
        </div>
      </div>

      {/* navigation columns */}
      <div className="container-x grid gap-10 border-t border-line py-14 sm:grid-cols-2 lg:grid-cols-4">
        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
              {col.title}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="link-underline inline-block text-sm text-muted transition-colors hover:text-fg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* bottom bar */}
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-6 py-7 lg:flex-row lg:items-center lg:justify-between">
          <Logo variant="dark" />
          {/* social profiles — footer bottom only */}
          <div className="flex items-center gap-2.5">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`More Visible on ${label}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-1 hover:border-brand-red hover:bg-brand-red hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
            <Link href="/privacy-policy" className="link-underline transition-colors hover:text-fg">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="link-underline transition-colors hover:text-fg">
              Terms &amp; Conditions
            </Link>
            <Link href="/careers" className="link-underline transition-colors hover:text-fg">
              Careers
            </Link>
            <Link href="/sitemap" className="link-underline transition-colors hover:text-fg">
              Sitemap
            </Link>
            <span>
              © {year} {siteConfig.name}. All rights reserved.
            </span>
          </div>
        </div>
        <div className="container-x pb-8">
          <p className="rounded-[6px] border border-line bg-card px-4 py-3 text-[11px] leading-relaxed text-muted">
            <strong className="text-fg/70">Demonstration notice:</strong> {siteConfig.demoNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
