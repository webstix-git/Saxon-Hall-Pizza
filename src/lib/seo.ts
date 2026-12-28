import type { Metadata } from "next";

export const SITE_URL = "https://www.saxonhallpizza.com";
export const SITE_NAME = "Saxon Hall Pizza & Pub";

export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

type PageSeo = {
  name: string;
  title: string;
  description: string;
  schemaType?: string;
  priority?: number;
  changeFrequency?: "weekly" | "monthly" | "yearly";
  noindex?: boolean;
};

export const PAGES = {
  "/": {
    name: "Home",
    title: "Saxon Hall Pizza & Pub | Pizza in Brownsville, MN",
    description:
      "Enjoy scratch-made pizza, appetizers, and a full bar at Saxon Hall Pizza & Pub in Brownsville, MN. Stop in for happy hour, bingo, or rent the hall.",
    priority: 1,
    changeFrequency: "weekly",
  },
  "/menu": {
    name: "Menu",
    title: "Pizza Menu in Brownsville, MN | Saxon Hall Pizza & Pub",
    description:
      "Browse the Saxon Hall menu: specialty and build-your-own pizzas, calzones, appetizers, tap beer, wine, and cocktails in Brownsville, MN.",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  "/hall-rental": {
    name: "Hall Rental",
    title: "Hall Rental in Brownsville, MN | Saxon Hall Pizza & Pub",
    description:
      "Rent the hall at Saxon Hall Pizza & Pub in Brownsville, MN for birthdays, weddings, showers, and community events, with pizza and a bar on site.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  "/events": {
    name: "Events",
    title: "Bingo, Meat Raffles & Events | Saxon Hall Pizza & Pub",
    description:
      "Join Saxon Hall Pizza & Pub in Brownsville, MN for bingo, meat raffles, happy hour, and evenings in the beer garden by the fire pit.",
    priority: 0.8,
    changeFrequency: "weekly",
  },
  "/about": {
    name: "About Us",
    title: "About Our Brownsville Pizzeria | Saxon Hall Pizza & Pub",
    description:
      "Learn the history of Saxon Hall Pizza & Pub, a veteran-owned restaurant and pub in a historic stone building in Brownsville, MN.",
    schemaType: "AboutPage",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  "/gallery": {
    name: "Gallery",
    title: "Photo Gallery | Saxon Hall Pizza & Pub, Brownsville MN",
    description:
      "See photos of the pizza, appetizers, drinks, bar, and upstairs hall at Saxon Hall Pizza & Pub in Brownsville, MN.",
    schemaType: "ImageGallery",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  "/contact": {
    name: "Contact Us",
    title: "Contact & Hours | Saxon Hall Pizza & Pub, Brownsville MN",
    description:
      "Contact Saxon Hall Pizza & Pub at 702 Main St., Brownsville, MN. Call 507-482-4255, check our hours, or send a hall rental inquiry.",
    schemaType: "ContactPage",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/ai-readiness": {
    name: "AI Readiness Service Index",
    title: "Business Facts & Service Index | Saxon Hall Pizza & Pub",
    description:
      "Key facts about Saxon Hall Pizza & Pub in Brownsville, MN, including location, hours, menu highlights, events, and hall rental details.",
    priority: 0.4,
    changeFrequency: "monthly",
  },
  "/site-map": {
    name: "Site Map",
    title: "Site Map | Saxon Hall Pizza & Pub",
    description:
      "Find every page on the Saxon Hall Pizza & Pub website, including the menu, events, hall rental, gallery, and contact information.",
    schemaType: "CollectionPage",
    priority: 0.3,
    changeFrequency: "monthly",
  },
  "/privacy-policy": {
    name: "Privacy Policy",
    title: "Privacy Policy | Saxon Hall Pizza & Pub",
    description:
      "Read how Saxon Hall Pizza & Pub collects, uses, and protects your personal information when you visit our website or contact us.",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  "/ai-policy": {
    name: "AI Policy",
    title: "AI Policy | Saxon Hall Pizza & Pub",
    description:
      "Learn how Saxon Hall Pizza & Pub uses AI tools, how our staff reviews content, and how we protect guest information.",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  "/thank-you": {
    name: "Thank You",
    title: "Thank You for Contacting Us | Saxon Hall Pizza & Pub",
    description: "Thanks for reaching out to Saxon Hall Pizza & Pub in Brownsville, MN. We will get back in touch with you shortly.",
    noindex: true,
  },
} satisfies Record<string, PageSeo>;

export type PagePath = keyof typeof PAGES;

export const getPage = (path: PagePath): PageSeo => PAGES[path];

const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Saxon Hall Pizza & Pub in Brownsville, MN" };

export function pageMetadata(path: PagePath): Metadata {
  const { title, description, noindex } = getPage(path);
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { type: "website", locale: "en_US", siteName: SITE_NAME, title, description, url, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export const notFoundMetadata: Metadata = {
  title: { absolute: "Page Not Found | Saxon Hall Pizza & Pub" },
  description: "The page you were looking for could not be found. Browse the Saxon Hall Pizza & Pub menu, events, and hall rental pages.",
};
