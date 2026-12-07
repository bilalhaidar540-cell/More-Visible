/**
 * Breadcrumbs with BreadcrumbList structured data (server component).
 */
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  theme = "light",
  className = "",
}: {
  items: Crumb[];
  theme?: "light" | "dark";
  className?: string;
}) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `https://www.morevisible.com${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${className}`}
      >
        {all.map((item, i) => {
          const isLast = i === all.length - 1;
          return (
            <span key={item.label} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    theme === "dark"
                      ? "text-white/50 hover:text-brand-yellow"
                      : "text-brand-ink/45 hover:text-brand-gold"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={theme === "dark" ? "text-white/85" : "text-brand-ink/80"}>
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  className={`h-3 w-3 ${theme === "dark" ? "text-white/25" : "text-brand-ink/25"}`}
                />
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
