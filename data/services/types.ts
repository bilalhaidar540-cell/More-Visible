/** Shared types for the four service categories. */

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  /** Unique one-sentence description shown on cards and the service hero. */
  desc: string;
  /** Key deliverables (4–6). */
  features: string[];
  /** Service-specific FAQs. */
  faqs: ServiceFaq[];
}

export interface ServiceSubCategory {
  slug: string;
  title: string;
  intro: string;
  services: ServiceItem[];
}

export interface ServiceCategory {
  slug: string;
  title: string;
  /** Short label for nav/cards. */
  shortTitle: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  /** Sub-categories (SEO, Web Development) … */
  subCategories?: ServiceSubCategory[];
  /** … or a flat list of individual services (Graphic Designing, Video Editing). */
  services?: ServiceItem[];
}
