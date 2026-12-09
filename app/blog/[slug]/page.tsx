import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Clock, User, Tag } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { RichText } from "@/components/blog/rich-text";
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
      logo: { "@type": "ImageObject", url: "https://www.morevisible.com/icon.png" },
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
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
        compact
      />

      {/* meta strip */}
      <section className="border-b border-line bg-surface py-5">
        <div className="container-x flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-fg/60">
          <span className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-brand-red-dark" />
            {post.author} — {post.authorRole}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-brand-red-dark" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-brand-red-dark" />
            {post.readTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-brand-red-dark" />
            {post.tags.join(", ")}
          </span>
        </div>
      </section>

      {/* cover */}
      <section className="bg-card pb-4 pt-10">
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
      <article className="bg-card py-12 lg:py-16">
        <div className="container-x">
          <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:order-2">
            <nav aria-label="Table of contents" className="rounded-[6px] border border-line bg-surface p-5 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-fg">Table of contents</h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed">
                {post.content.map((section, i) => (
                  <li key={i}>
                    <a href={`#section-${i + 1}`} className="text-fg/75 transition-colors hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red">{section.heading}</a>
                    {!!section.subsections?.length && (
                      <ol className="mt-2 space-y-2 border-l border-line pl-3">
                        {section.subsections.map((sub, j) => (
                          <li key={j}><a href={`#section-${i + 1}-${j + 1}`} className="text-muted transition-colors hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red">{sub.heading}</a></li>
                        ))}
                      </ol>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="min-w-0 max-w-3xl lg:order-1">
            {post.content.map((section, i) => (
              <Reveal key={section.heading} delay={0.02 * i}>
                <section className="mb-10">
                  <h2 id={`section-${i + 1}`} className="scroll-mt-28 font-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-bold leading-snug tracking-tight text-fg">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, pi) => (
                    <p key={pi} className="mt-4 text-base leading-[1.85] text-fg/70">
                      <RichText text={para} />
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[6px] bg-brand-red" />
                          <span className="text-[15px] leading-relaxed text-fg/75"><RichText text={item} /></span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.subsections?.map((sub, j) => (
                    <div key={sub.heading} className="mt-8">
                      <h3 id={`section-${i + 1}-${j + 1}`} className="scroll-mt-28 font-display text-[clamp(1.1rem,2vw,1.35rem)] font-bold leading-snug tracking-tight text-fg">
                        {sub.heading}
                      </h3>
                      {sub.paragraphs.map((para, pi) => (
                        <p key={pi} className="mt-3 text-base leading-[1.85] text-fg/70">
                          <RichText text={para} />
                        </p>
                      ))}
                    </div>
                  ))}
                </section>
              </Reveal>
            ))}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm font-medium text-fg/70">
                Enjoyed this article? Get insights like this in your inbox — or talk to us about
                your goals.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-[6px] bg-fg px-6 py-3 text-sm font-bold text-bg transition-colors hover:bg-brand-red hover:text-white"
              >
                Talk to Us
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
          </div>
        </div>
      </article>

      {/* related */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
              Keep reading
            </h2>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-fg/70 hover:text-fg"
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
                className="group rounded-[6px] border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-red"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-red-dark">
                  {r.category}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-fg transition-colors group-hover:text-brand-red-dark">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-fg/55">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let's Turn Insight Into *Results*" />
    </>
  );
}
