import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { CtaBand } from "@/components/layout/cta-band";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Insights & Blog — Digital Marketing Articles | More Visible",
  description:
    "Practical articles on SEO, performance marketing, AI, CRO, social media and marketing automation — written by the specialists doing the work.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHeader
        eyebrow="Our Insights"
        title="Ideas Worth Implementing"
        highlight="Implementing"
        description="Practical thinking on search, media, AI and growth — no fluff, no recycled listicles, just what our specialists are seeing work right now."
        crumbs={[{ label: "Insights" }]}
        highlights={["SEO", "Performance Marketing", "AI & GEO", "CRO", "Automation"]}
      />

      {/* featured post */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Latest article
          </p>
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-6 grid items-center gap-10 overflow-hidden rounded-[28px] border border-brand-ink/8 bg-brand-mist/50 p-6 transition-all duration-500 hover:border-brand-yellow hover:shadow-[0_32px_80px_rgba(23,23,23,0.12)] lg:grid-cols-2 lg:p-8"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  priority
                />
                <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink">
                  {featured.category}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-brand-ink/50">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(featured.date)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    {featured.author}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight tracking-tight text-brand-ink">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-brand-ink/60">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
                  Read article
                  <ArrowUpRight className="h-4 w-4 text-brand-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* grid */}
      <section className="bg-brand-mist py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="More Insights" title="Keep *Learning*" className="max-w-2xl" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-ink/8 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow hover:shadow-[0_28px_70px_rgba(23,23,23,0.12)]"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 1024px) 90vw, 28vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-brand-ink/45">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-brand-ink transition-colors group-hover:text-brand-gold">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-ink/55">{post.excerpt}</p>
                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-brand-ink">
                      Read article
                      <ArrowUpRight className="h-4 w-4 text-brand-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer Action Over *Reading*?"
        text="Book a free consultation and get tailored recommendations for your business — not generic advice."
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
