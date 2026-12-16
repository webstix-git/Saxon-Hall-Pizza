import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Page Not Found | Saxon Hall Pizza & Pub",
};

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/hall-rental", label: "Hall Rental" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/ai-policy", label: "AI Policy" },
  { href: "/ai-readiness", label: "AI Readiness Service Index" },
  { href: "/site-map", label: "Site Map" },
];

export default function NotFound() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
      <section className="page-hero" style={{backgroundImage: "url('/assets/bar-area.jpg')"}}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>404</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Page Not&nbsp;Found</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>Looks like that page wandered off the dance floor. Head back home or browse the menu while you are still here.</p>
          </div>
        </div>
      </section>
      <nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{ background: "#faf6ea" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
          <a href="/">Home</a>
          <span className="sep">/</span>
          <span className="current">Page Not Found</span>
        </div>
      </nav>
      <section style={{ background: "#faf6ea", padding: "72px 0 96px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
            <h2 style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: "800", color: "#1c1c1c" }}>Try one of these pages</h2>
            <p style={{ margin: "0", fontSize: "18px", color: "#5a5650", textWrap: "pretty" }}>
              Every page on the site is listed below, or give us a call and we will point you in the right&nbsp;direction.
            </p>
            <ul style={{ margin: "8px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "18px" }}>
              {pages.map((page) => (
                <li key={page.href}>
                  <a className="content-link" href={page.href}>
                    {page.label}
                  </a>
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>
              <a className="btn" href="/" style={{ background: "#f4e22c", color: "#1c1c1c" }}>
                Back To The Homepage
              </a>
              <a className="btn" href="tel:5074824255" style={{ background: "#1a1a1a", color: "#f4e22c" }}>
                Call 507-482-4255
              </a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
