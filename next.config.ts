import type { NextConfig } from "next";
import { serviceCategories, serviceHref } from "./data/services";
import { consolidatedParent } from "./data/services/consolidation";

const nextConfig: NextConfig = {
  // Explicit 301s preserve older service URLs and legacy nested links.
  async redirects() {
    return serviceCategories.flatMap((category) => (category.subCategories ?? []).flatMap((sub) =>
      sub.services.flatMap((service) => {
        const destination = serviceHref(category, service, sub);
        const nested = { source: `/services/${category.slug}/${sub.slug}/${service.slug}`, destination, statusCode: 301 };
        const parent = consolidatedParent(category.slug, service.slug);
        return parent ? [nested, { source: `/services/${category.slug}/${service.slug}`, destination, statusCode: 301 }] : [nested];
      }),
    ));
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Dev-only: allow the live preview proxy (e2b.app) to reach `next dev`
  allowedDevOrigins: ["*.e2b.app", "localhost"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
