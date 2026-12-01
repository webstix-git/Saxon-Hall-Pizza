import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Site Map | Saxon Hall Pizza",
};

const menuPages = [
  { href: "/menu#appetizers", label: "Appetizers" },
  { href: "/menu#specialty", label: "Pizza" },
  { href: "/menu#thin-crust", label: "Thin Crust Pizza" },
  { href: "/menu#calzone", label: "Calzone" },
  { href: "/menu#toppings", label: "Toppings" },
  { href: "/menu#drinks", label: "Drinks" },
  { href: "/menu#drinks-cans", label: "Cans" },
  { href: "/menu#drinks-specialties", label: "Specialties" },
  { href: "/menu#drinks-bottles", label: "Bottles" },
  { href: "/menu#drinks-wine", label: "Wine" },
  { href: "/menu#drinks-soda", label: "Soda" },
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
      <SiteHeader />
      <section className="page-hero" style={{backgroundImage: "url('/assets/bar-area.jpg')"}}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Site Map</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Site&nbsp;Map</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>Menu sections in one&nbsp;place.</p>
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
          <div style={{ display: "flex", flexDirection: "column", gap: "36px", maxWidth: "420px" }}>
            <div>
              <h2 style={{ fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "16px" }}>Menu</h2>
              <LinkList items={menuPages} />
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
