import StructuredData from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = pageMetadata("/site-map");

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/hall-rental", label: "Hall Rental" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

const menuSections = [
  { href: "/menu#appetizers", label: "Appetizers" },
  { href: "/menu#specialty", label: "Specialty Pizzas" },
  { href: "/menu#thin-crust", label: "Thin Crust Pizza" },
  { href: "/menu#calzone", label: "Calzone" },
  { href: "/menu#drinks", label: "Drinks" },
];

const policies = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/ai-policy", label: "AI Policy" },
  { href: "/ai-readiness", label: "AI Readiness Service Index" },
];

function LinkList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul style={{ margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "18px" }}>
      {items.map((item) => (
        <li key={item.href + item.label}>
          <a className="content-link" href={item.href}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <StructuredData path="/site-map" />
      <SiteHeader />
      <section className="page-hero" style={{backgroundImage: "url('/assets/bar-area.webp')"}}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Site Map</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Site&nbsp;Map</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>Find every page in one&nbsp;place.</p>
          </div>
        </div>
      </section>
      <nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{ background: "#faf6ea" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
          <a href="/">Home</a>
          <span className="sep">/</span>
          <span className="current">Site Map</span>
        </div>
      </nav>
      <section style={{ background: "#faf6ea", padding: "72px 0 96px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box" }} className="prose">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: "36px" }}>
            <div>
              <h2 style={{ fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "16px" }}>Pages</h2>
              <LinkList items={pages} />
            </div>
            <div>
              <h2 style={{ fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "16px" }}>Menu Sections</h2>
              <LinkList items={menuSections} />
            </div>
            <div>
              <h2 style={{ fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "16px" }}>Policies &amp; Info</h2>
              <LinkList items={policies} />
            </div>
          </div>
          <div style={{ marginTop: "40px" }}>
            <a className="btn" href="/" style={{ background: "#f4e22c", color: "#1c1c1c" }}>
              Back To Home
            </a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
