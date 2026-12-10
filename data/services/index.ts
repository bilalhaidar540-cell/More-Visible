/**
 * Service catalogue — the four approved categories.
 * Every page under /services is driven from this data.
 */
import type {
  ServiceCategory,
  ServiceItem,
  ServiceSubCategory,
} from "./types";
import { seoCategory } from "./seo";
import { consolidatedParent } from "./consolidation";
import { webDevelopmentCategory } from "./web-development";
import {
  graphicDesigningCategory,
  videoEditingCategory,
} from "./creative";

export type { ServiceCategory, ServiceItem, ServiceSubCategory };

export const serviceCategories: ServiceCategory[] = [
  seoCategory,
  webDevelopmentCategory,
  graphicDesigningCategory,
  videoEditingCategory,
];

export function getCategory(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.slug === slug);
}

export interface ResolvedServicePage {
  kind: "sub" | "service";
  category: ServiceCategory;
  sub?: ServiceSubCategory;
  service?: ServiceItem;
  path: string;
  siblings: ServiceItem[];
}

/** Resolve /services/[category]/[slug] — a sub-category or an individual service. */
export function resolveServicePage(
  categorySlug: string,
  slug: string,
): ResolvedServicePage | undefined {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  const sub = category.subCategories?.find((s) => s.slug === slug);
  if (sub) {
    return {
      kind: "sub",
      category,
      sub,
      path: `/services/${category.slug}/${sub.slug}`,
      siblings: sub.services,
    };
  }
  const services = [
    ...(category.services ?? []),
    ...(category.subCategories?.flatMap((s) => s.services) ?? []),
  ];
  const service = services.find((s) => s.slug === slug);
  if (service) {
    const parent = category.subCategories?.find((s) =>
      s.services.some((x) => x.slug === slug),
    );
    return {
      kind: "service",
      category,
      sub: parent,
      service,
      path: `/services/${category.slug}/${service.slug}`,
      siblings: services,
    };
  }
  return undefined;
}

/** Preferred URL for a service, including the relevant section when consolidated. */
export function serviceHref(category: ServiceCategory, service: ServiceItem, sub?: ServiceSubCategory): string {
  const parent = consolidatedParent(category.slug, service.slug) ?? (sub?.slug === service.slug ? sub.slug : undefined);
  return parent ? `/services/${category.slug}/${parent}#service-${service.slug}` : `/services/${category.slug}/${service.slug}`;
}

/** Services whose complete content is rendered on this parent page. */
export function sectionServices(category: ServiceCategory, parentSlug: string): ServiceItem[] {
  const sub = category.subCategories?.find((entry) => entry.slug === parentSlug);
  return (sub?.services ?? category.services ?? []).filter((service) =>
    consolidatedParent(category.slug, service.slug) === parentSlug || sub?.slug === service.slug,
  );
}

/** All static paths for /services/[category]/[slug]. */
export function allServicePageParams(): { category: string; slug: string }[] {
  return serviceCategories.flatMap((category) =>
    category.subCategories
      ? category.subCategories.flatMap((sub) =>
          [
            { category: category.slug, slug: sub.slug },
            ...sub.services.filter((s) => !consolidatedParent(category.slug, s.slug) && s.slug !== sub.slug).map((s) => ({
              category: category.slug,
              slug: s.slug,
            })),
          ],
        )
      : (category.services ?? []).map((s) => ({
          category: category.slug,
          slug: s.slug,
        })),
  );
}

/** Every individual service across the catalogue (for cross-links). */
export function allServices(): {
  category: ServiceCategory;
  sub?: ServiceSubCategory;
  service: ServiceItem;
  path: string;
}[] {
  return serviceCategories.flatMap((category) => {
    const flat = (category.services ?? []).map((service) => ({
      category,
      service,
      path: serviceHref(category, service),
    }));
    const nested = (category.subCategories ?? []).flatMap((sub) =>
      sub.services.map((service) => ({
        category,
        sub,
        service,
        path: serviceHref(category, service, sub),
      })),
    );
    return [...flat, ...nested];
  });
}


/** Resolve a category, sub-category or service by any slug (for cross-links). */
export function findServicePageBySlug(
  slug: string,
): { title: string; categoryTitle: string; desc: string; path: string } | undefined {
  for (const category of serviceCategories) {
    if (category.slug === slug)
      return { title: category.shortTitle, categoryTitle: "Service Line", desc: category.intro, path: `/services/${category.slug}` };
    for (const sub of category.subCategories ?? []) {
      if (sub.slug === slug)
        return { title: sub.title, categoryTitle: category.shortTitle, desc: sub.intro, path: `/services/${category.slug}/${sub.slug}` };
      for (const service of sub.services) {
        if (service.slug === slug)
          return { title: service.title, categoryTitle: category.shortTitle, desc: service.desc, path: serviceHref(category, service, sub) };
      }
    }
    for (const service of category.services ?? []) {
      if (service.slug === slug)
        return { title: service.title, categoryTitle: category.shortTitle, desc: service.desc, path: serviceHref(category, service) };
    }
  }
  return undefined;
}
