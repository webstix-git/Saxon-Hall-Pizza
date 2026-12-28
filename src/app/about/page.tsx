import StructuredData from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
import SiteImage from "@/components/SiteImage";
import AboutTimeline from "@/components/AboutTimeline";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = pageMetadata("/about");

const timeline = [
  {
    year: "1878",
    title: "Blacksmith and repair shop",
    paragraphs: [
      "In 1878 you would be surrounded by machinery, blacksmith tools, a hot forge, raw materials, and finished goods belonging to Thomas Graf. The building served as his blacksmith and repair shop until his death on September 28, 1947.",
    ],
  },
  {
    year: "1948",
    title: "School buses and auto repair",
    paragraphs: [
      "In 1948 William Miller purchased the building to garage their school buses on site until the 1970s, when John (Jack) Blixt used the premises to work on automobiles. Jack also rented the building to Francis (Frank) Dvorak, who repaired cars, trucks, and anything that would fit through the doors.",
    ],
  },
  {
    year: "1982",
    title: "Renovation and stone facade",
    paragraphs: [
      "After nearly 100 years of soot, grease, and grime, Saxon Hall took on a major renovation starting in 1982, when Debbie and Gary Knoll purchased the structure. The Knolls envisioned a woodshop creating craft goods, and after considerable sandblasting, the grease was replaced with sawdust.",
      "It was also at this time that the south face of the building began its transformation to the signature stone facade of Saxon Hall you see today. Stone by stone, Gary Knoll would drive to Caledonia with his old Chevy pickup and search for the perfect stones to return to his project. He salvaged all stones from the St. John the Baptist Catholic Church that was torn down to make room for the new Sprague bank building, now Merchants Bank Caledonia. The stonework of Saxon Hall was completed with the additional services of Ken and George Geiwitz.",
    ],
  },
  {
    year: "2000",
    title: "A restaurant and beer hall",
    paragraphs: [
      "In 2000 the great stone structure was sold once again, this time to Steve Weidman. Steve had traveled the Lower Saxony region in Germany and dreamed of a restaurant and beer hall that would resemble the half-timber and stone architecture found in that region.",
      "To manifest his dream, Steve, with the help of a number of local gifted craftsmen, would handcraft every rustic detail of the interior and half-timber exterior you see in Saxon Hall today. The custom-made bar, pub tables, ceiling timbers, and support posts were resurfaced and refinished with lumber painstakingly reclaimed from an old Iowa barn. An old school bus would be the mode of transportation to bring the many large barn beams from Iowa to Saxon.",
    ],
  },
  {
    year: "Today",
    title: "More than 20 years of guests",
    paragraphs: [
      "Today, Saxon Hall Pizza & Pub is owned by Sylvan Fix, a U.S. Air Force veteran who served from 1974 to 1979 and remains actively involved in the American Legion at the local, state and national levels. Sylvan carries on Saxon Hall’s tradition of great pizza, warm hospitality and community connection that has welcomed guests for more than 20 years.",
    ],
  },
];

const highlightIconProps = {
  width: 30,
  height: 30,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#f4e22c",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const highlights = [
  {
    title: "Scratch-made pizza",
    text: "Made-from-scratch pizzas featuring homemade dough, sauce and sausage.",
    icon: <img src="/icons/about-us/pizza-slice.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" width={30} height={30} />,
  },
  {
    title: "Bar and appetizers",
    text: "Appetizers and a full-service bar.",
    icon: (
      <svg {...highlightIconProps}>
        <path d="M6 8h9v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" />
        <path d="M15 10h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
        <path d="M6 8c0-2 1.5-3 3-3s3 1 3 3" />
      </svg>
    ),
  },
  {
    title: "Beer garden",
    text: "An outdoor beer garden with a fire pit.",
    icon: (
      <svg {...highlightIconProps}>
        <path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z" />
      </svg>
    ),
  },
  {
    title: "Happy hour",
    text: "Happy hour specials.",
    icon: (
      <svg {...highlightIconProps}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </svg>
    ),
  },
  {
    title: "Veteran owned",
    text: "Owned by a U.S. Air Force veteran.",
    icon: (
      <svg {...highlightIconProps}>
        <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" />
        <path d="M12 8l1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" />
      </svg>
    ),
  },
  {
    title: "Hall rental",
    text: "Private event space and hall rentals.",
    icon: (
      <svg {...highlightIconProps}>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    title: "Hospitality",
    text: "Genuine small-town hospitality.",
    icon: (
      <svg {...highlightIconProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14a5 5 0 0 1 6 5" />
      </svg>
    ),
  },
];

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <StructuredData path="/about" />
      <SiteHeader />
      <section className="page-hero" style={{ backgroundImage: "url('/assets/exterior-front.webp')" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>About Us</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>About Saxon&nbsp;Hall Pizza &amp; Pub</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>
              A neighborhood restaurant, pub, and gathering place in Brownsville, Minnesota, welcoming guests for more than two decades.
            </p>
          </div>
        </div>
      </section>
      <nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{ background: "#faf6ea" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
          <a href="/">Home</a>
          <span className="sep">/</span>
          <span className="current">About Us</span>
        </div>
      </nav>

      <section style={{ background: "#faf6ea", padding: "88px 0 72px" }}>
        <div className="wrap">
          <div className="about-split">
            <div className="about-split-copy">
              <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#c8102e" }}>The building</div>
              <h2 style={{ fontWeight: "800", color: "#1c1c1c" }}>The History of Saxon&nbsp;Hall</h2>
              <p className="about-lead">
                This great stone structure, Saxon Hall, has had a very diverse history.
              </p>
              <AboutTimeline items={timeline} />
            </div>
            <div className="about-split-media">
              <figure className="about-photo about-photo--history">
                <SiteImage src="/assets/history-building-stone.webp" alt="Historic stone building that later became Saxon Hall Pizza & Pub" />
                <figcaption>The stone building in its earlier years</figcaption>
              </figure>
              <figure className="about-photo about-photo--history">
                <SiteImage src="/assets/history-blacksmith-shop.webp" alt="Blacksmith shop interior with forge, tools, and workers" />
                <figcaption>Thomas Graf’s blacksmith and repair shop</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "#111111", padding: "80px 0" }}>
        <div className="wrap">
          <div className="about-split about-split--today">
            <div className="about-split-media">
              <figure className="about-photo about-photo--today about-photo--today-lg">
                <SiteImage src="/assets/exterior-front.webp" alt="Saxon Hall Pizza & Pub front with stone, half-timber, and patio seating" />
                <figcaption>Saxon Hall Pizza &amp; Pub</figcaption>
              </figure>
              <div className="about-today-thumbs">
                <figure className="about-photo about-photo--today">
                  <SiteImage src="/assets/front-street-view.webp" alt="Front of Saxon Hall with the Sachsen Halle signs and stone facade on a sunny day" />
                  <figcaption>Front of Saxon Hall</figcaption>
                </figure>
                <figure className="about-photo about-photo--today">
                  <SiteImage src="/assets/bar-area.webp" alt="Saxon Hall bar with stools, liquor shelves, and stone wall" />
                  <figcaption>The bar</figcaption>
                </figure>
                <figure className="about-photo about-photo--today">
                  <SiteImage src="/assets/hall-upstairs.webp" alt="Upstairs hall with picnic tables, stone walls, and timber beams" />
                  <figcaption>Upstairs hall</figcaption>
                </figure>
              </div>
            </div>
            <div className="about-split-copy">
              <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Today</div>
              <h2 style={{ fontWeight: "800", color: "#ffffff" }}>Saxon Hall Today</h2>
              <p className="about-lead about-lead--light">
                From that long building history, Saxon Hall Pizza &amp; Pub is today a welcoming neighborhood restaurant, pub, and community gathering place in Brownsville. Guests come for made-from-scratch pizza, a full-service bar, and a hall that still feels like a small-town gathering place.
              </p>
              <p className="about-lead about-lead--light">
                The kitchen still builds every pie from homemade dough, sauce, and sausage, with a full list of <a className="content-link content-link--light" href="/menu#appetizers">appetizers</a> and <a className="content-link content-link--light" href="/menu#drinks">drinks</a> close at hand. Weeknights and weekends both bring happy hour specials, and the bar stays busy with regulars, travelers, and families sharing a table.
              </p>
              <p className="about-lead about-lead--light">
                Outside, the beer garden and fire pit give guests room to sit with a drink. Inside, the custom bar, pub tables, and upstairs hall carry the rustic character of the old stone building. See them in our <a className="content-link content-link--light" href="/gallery">photo gallery</a>. Live music, <a className="content-link content-link--light" href="/events#bingo">bingo</a>, <a className="content-link content-link--light" href="/events#meat-raffles">meat raffles</a>, and <a className="content-link content-link--light" href="/hall-rental">private events</a> keep the hall in use, and the welcome is the same for first-time visitors and longtime neighbors.
              </p>
            </div>
          </div>
          <div className="about-today-highlights">
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>At Saxon Hall</div>
            <h2 className="about-today-highlights-title">Pizza, drinks, and a gathering place</h2>
            <div className="about-highlights about-highlights--today">
              {highlights.map((item) => (
                <article key={item.title} className="about-highlight">
                  <div className="about-highlight-head">
                    {item.icon}
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner" style={{ backgroundImage: "url('/assets/exterior-front.webp')" }}>
        <div className="cta-banner-inner">
          <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Visit us</div>
          <h2>Come Experience Saxon&nbsp;Hall</h2>
          <p>If you come as a stranger, we hope you leave as a friend.</p>
          <div className="cta-banner-actions">
            <a className="btn" href="/menu" style={{ background: "#f4e22c", color: "#1c1c1c" }}>View Our Menu</a>
            <a className="btn" href="/events" style={{ background: "#c8102e", color: "#ffffff" }}>Upcoming Events</a>
            <a className="btn" href="/hall-rental" style={{ background: "transparent", color: "#ffffff", boxShadow: "inset 0 0 0 2px #ffffff" }}>Hall Rental</a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
