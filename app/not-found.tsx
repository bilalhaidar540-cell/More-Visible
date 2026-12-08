import Link from "next/link";
import { ArrowUpRight, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden bg-surface px-6 py-32 text-center text-fg">
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-[6px] bg-brand-red/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <p className="font-display text-[clamp(6rem,18vw,11rem)] font-bold leading-none tracking-tight text-brand-red">
          404
        </p>
        <h1 className="mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight tracking-tight">
          This Page Has Gone <span className="text-brand-red">Invisible</span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
          Even the best strategies hit a dead link sometimes. Let&apos;s get you back to
          growing your visibility.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="mv-fill mv-fill-deep group inline-flex items-center gap-2.5 rounded-[6px] bg-brand-red px-8 py-4 text-[15px] font-bold text-white transition-transform duration-300 hover:-translate-y-1"
          >
            <Home className="h-4.5 w-4.5" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] border-2 border-line px-8 py-4 text-[15px] font-bold text-fg transition-all duration-300 hover:border-brand-red hover:text-brand-red"
          >
            <Search className="h-4.5 w-4.5" />
            Explore Services
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand-red"
          >
            Contact us
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
