import { GALLERY_ITEMS } from "@/lib/galleryData";
import { APPETIZERS, DRINK_GROUPS, PIZZAS } from "@/lib/menuData";
import { absoluteUrl, getPage, SITE_NAME, SITE_URL, type PagePath } from "@/lib/seo";

const BUSINESS_ID = `${SITE_URL}/#restaurant`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const MENU_ID = `${SITE_URL}/menu#menu`;

const address = {
  "@type": "PostalAddress",
  streetAddress: "702 Main St.",
  addressLocality: "Brownsville",
  addressRegion: "MN",
  postalCode: "55919",
  addressCountry: "US",
};

const hours = (dayOfWeek: string[], opens: string, closes: string) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek,
  opens,
  closes,
});

const business = {
  "@type": ["Restaurant", "BarOrPub"],
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/saxon-hall-logo.webp`,
  image: [`${SITE_URL}/assets/exterior-front.webp`, `${SITE_URL}/assets/saxon-hall-interior-hero.webp`, `${SITE_URL}/assets/taco-pizza.webp`],
  description: getPage("/").description,
  slogan: "If you come as a stranger, we hope you leave as a friend.",
  telephone: "+1-507-482-4255",
  email: "saxonhallpizza@gmail.com",
  address,
  hasMap: "https://maps.google.com/?q=702+Main+St,+Brownsville,+MN+55919",
  servesCuisine: ["Pizza", "American"],
  hasMenu: absoluteUrl("/menu"),
  openingHoursSpecification: [
    hours(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "15:00", "01:00"),
    hours(["Saturday", "Sunday"], "12:00", "21:00"),
  ],
  sameAs: ["https://www.facebook.com/saxonhallpizza/", "https://www.yelp.com/biz/saxon-hall-brownsville"],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en-US",
  publisher: { "@id": BUSINESS_ID },
};

const offer = (price: number, name?: string) => ({
  "@type": "Offer",
  ...(name ? { name } : {}),
  price: price.toFixed(2),
  priceCurrency: "USD",
});

const menu = {
  "@type": "Menu",
  "@id": MENU_ID,
  name: `${SITE_NAME} Menu`,
  url: absoluteUrl("/menu"),
  hasMenuSection: [
    {
      "@type": "MenuSection",
      name: "Anytime Appetizers",
      hasMenuItem: APPETIZERS.map((a) => ({
        "@type": "MenuItem",
        name: a.name,
        ...(a.note ? { description: a.note } : {}),
        offers: offer(a.price),
      })),
    },
    {
      "@type": "MenuSection",
      name: "Specialty Pizzas",
      hasMenuItem: PIZZAS.map((p) => ({
        "@type": "MenuItem",
        name: p.name,
        ...(p.desc ? { description: p.desc } : {}),
        offers: [offer(p.p12, '12"'), offer(p.p16, '16"')],
      })),
    },
    {
      "@type": "MenuSection",
      name: "Build Your Own Pizza",
      hasMenuItem: [
        { "@type": "MenuItem", name: "Thin Crust Cheese Pizza", offers: [offer(8, '8"'), offer(13, '12"'), offer(17, '16"')] },
        { "@type": "MenuItem", name: "Cheese Calzone", offers: offer(10.75, '12"') },
      ],
    },
    ...DRINK_GROUPS.map((g) => ({
      "@type": "MenuSection",
      name: g.title,
      hasMenuItem: g.items.map((d) => ({ "@type": "MenuItem", name: d.name })),
    })),
  ],
};

const faqs: [string, string][] = [
  ["Where is Saxon Hall Pizza & Pub located?", "702 Main St., Brownsville, MN 55919, serving Brownsville and nearby communities."],
  ["Do you make pizza from scratch?", "Yes. Homemade dough, sauce, and sausage are the foundation of every pie. See our pizza menu."],
  ["Can I rent the hall?", "Yes. The hall is available for birthdays, weddings, showers, and other private celebrations. Call 507-482-4255 or use the Contact page."],
  ["What is your tagline?", "If you come as a stranger, we hope you leave as a friend."],
];

function extras(path: PagePath): object[] {
  switch (path) {
    case "/menu":
      return [menu];
    case "/hall-rental":
      return [
        {
          "@type": "EventVenue",
          "@id": `${absoluteUrl(path)}#venue`,
          name: `${SITE_NAME} Hall`,
          description: getPage(path).description,
          url: absoluteUrl(path),
          image: `${SITE_URL}/assets/hall-rental-interior.webp`,
          address,
          telephone: "+1-507-482-4255",
          containedInPlace: { "@id": BUSINESS_ID },
        },
      ];
    case "/ai-readiness":
      return [
        {
          "@type": "FAQPage",
          "@id": `${absoluteUrl(path)}#faq`,
          mainEntity: faqs.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        },
      ];
    default:
      return [];
  }
}

export default function StructuredData({ path }: { path: PagePath }) {
  const page = getPage(path);
  const url = absoluteUrl(path);
  const breadcrumbId = `${url}#breadcrumb`;
  const isHome = path === "/";

  const webPage = {
    "@type": page.schemaType ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    ...(isHome ? {} : { breadcrumb: { "@id": breadcrumbId } }),
    ...(path === "/menu" ? { mainEntity: { "@id": MENU_ID } } : {}),
    ...(path === "/gallery"
      ? {
          image: GALLERY_ITEMS.map((item) => ({
            "@type": "ImageObject",
            contentUrl: `${SITE_URL}${item.src}`,
            caption: item.alt,
          })),
        }
      : {}),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: page.name, item: url },
    ],
  };

  const graph = [business, website, webPage, ...(isHome ? [] : [breadcrumb]), ...extras(path)];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
