/**
 * Blog index — category filters, featured articles and the full grid.
 * Client-side filtering keeps it fast and URL-friendly (?category=SEO).
 */
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { blogPosts, blogCategories, type BlogPost } from "@/data/blog";

function formatDate(date: string) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.09, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-line bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.22)]"
    >
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-brand-red px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>
          <h2 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-fg transition-colors duration-300 group-hover:text-brand-red">
            {post.title}
          </h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
            Read article
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function BlogPage() {
  const [category, setCategory] = useState<string>("All");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setReady(true);
      const params = new URLSearchParams(window.location.search);
      const c = params.get("category");
      if (c && (blogCategories as readonly string[]).includes(c)) setCategory(c);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const featured = blogPosts.filter((p) => p.featured).slice(0, 2);
  const filtered = category === "All" ? blogPosts : blogPosts.filter((p) => p.category === category);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="The More Visible Blog"
        highlight="Blog"
        description="Practical, useful articles on SEO, AI and digital marketing — written by the team at More Visible and grounded in real client work."
        crumbs={[{ label: "Blog" }]}
      />

      {/* category filters */}
      <section className="border-b border-line bg-bg py-6">
        <div className="container-x">
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Blog categories">
            {["All", ...blogCategories].map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
                  category === c
                    ? "border-brand-red bg-brand-red text-white"
                    : "border-line text-fg/70 hover:border-brand-red hover:text-brand-red"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* featured */}
      {category === "All" && featured.length > 0 && (
        <section className="bg-bg pb-4 pt-14">
          <div className="container-x">
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg">Featured Articles</h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {featured.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 28 }}
                  animate={ready ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative overflow-hidden rounded-[20px] border border-line bg-card"
                >
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="relative aspect-[21/10] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 1024px) 90vw, 45vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        priority={i === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-brand-ink/15 to-transparent" />
                      <div className="absolute bottom-5 left-6 right-6">
                        <span className="rounded-full bg-brand-red px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                          {post.category} · Featured
                        </span>
                        <h2 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-white lg:text-2xl">
                          {post.title}
                        </h2>
                        <p className="mt-2 text-sm text-white/75">
                          {formatDate(post.date)} · {post.readTime} · {post.author}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* grid */}
      <section className="bg-bg py-14 lg:py-20">
        <div className="container-x">
          <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
            {category === "All" ? "Latest Articles" : `${category} Articles`}
          </h2>
          {filtered.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post, i) => (
                <PostCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-muted">No articles in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
