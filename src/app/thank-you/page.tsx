import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Thank You | Saxon Hall Pizza & Pub",
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
      <section className="page-hero" style={{backgroundImage: "url('/assets/hall-entry.jpg')"}}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Contact</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Thank&nbsp;You</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>Your message is on its way to the hall.</p>
          </div>
        </div>
      </section>
      <nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{ background: "#faf6ea" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
          <a href="/">Home</a>
          <span className="sep">/</span>
          <a href="/contact">Contact Us</a>
          <span className="sep">/</span>
          <span className="current">Thank You</span>
        </div>
      </nav>
      <section style={{ background: "#faf6ea", padding: "72px 0 96px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#c8102e" }}>Request Received</div>
            <h2 style={{ fontSize: "clamp(36px,5vw,64px)", fontWeight: "800", color: "#1c1c1c" }}>Thanks for contacting&nbsp;us!</h2>
            <p style={{ margin: "0", fontSize: "20px", color: "#5a5650", maxWidth: "42ch" }}>We will get back in touch with you shortly.</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
