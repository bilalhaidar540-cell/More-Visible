import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Clock, User, Tag } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/animations/reveal";
import { CtaBand } from "@/components/layout/cta-band";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      url: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: "More Visible",
      logo: { "@type": "ImageObject", url: "https://www.morevisible.com/icon.svg" },
    },
    mainEntityOfPage: `https://www.morevisible.com/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <PageHeader
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        crumbs={[
          { label: "Insights", href: "/blog" },
          { label: post.title },
        ]}
        compact
      />

      {/* meta strip */}
      <section className="border-b border-brand-ink/8 bg-brand-mist py-5">
        <div className="container-x flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-brand-ink/60">
          <span className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-brand-gold" />
            {post.author} — {post.authorRole}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-brand-gold" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-brand-gold" />
            {post.readTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-brand-gold" />
            {post.tags.join(", ")}
          </span>
        </div>
      </section>

      {/* cover */}
      <section className="bg-white pb-4 pt-10">
        <div className="container-x">
          <Reveal>
            <div className="relative aspect-[21/10] overflow-hidden rounded-[24px]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="90vw"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* article body */}
      <article className="bg-white py-12 lg:py-16">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            {post.content.map((section, i) => (
              <Reveal key={section.heading} delay={0.02 * i}>
                <section className="mb-10">
                  <h2 className="font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-bold leading-snug tracking-tight text-brand-ink">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, pi) => (
                    <p key={pi} className="mt-4 text-base leading-[1.85] text-brand-ink/70">
                      {para}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                          <span className="text-[15px] leading-relaxed text-brand-ink/75">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </Reveal>
            ))}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-ink/8 bg-brand-mist p-6">
              <p className="text-sm font-medium text-brand-ink/70">
                Enjoyed this article? Get insights like this in your inbox — or talk to us about
                your goals.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-yellow hover:text-brand-ink"
              >
                Talk to Us
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* related */}
      <section className="bg-brand-mist py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-brand-ink">
              Keep reading
            </h2>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-ink/70 hover:text-brand-ink"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              All insights
            </Link>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group rounded-2xl border border-brand-ink/8 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">
                  {r.category}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-brand-ink transition-colors group-hover:text-brand-gold">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-brand-ink/55">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let's Turn Insight Into *Results*" />
    </>
  );
}
