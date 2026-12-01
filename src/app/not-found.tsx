import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Page Not Found | Saxon Hall Pizza",
};

export default function NotFound() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
<section className="page-hero"><div style={{maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%"}}><div style={{display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px"}}><div style={{fontSize: "13px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c"}}>404</div><h1 style={{fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px"}}>Page Not Found</h1><p style={{margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch"}}>Looks like that page wandered off the dance floor. Head back home or browse the menu while you are here.</p></div></div></section><nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{background: "#faf6ea"}}><div className="wrap" style={{display: "flex", flexWrap: "wrap", alignItems: "center"}}><a href="/">Home</a><span className="sep">/</span><span className="current">Page Not Found</span></div></nav><section style={{background: "#faf6ea", padding: "72px 0 96px"}}><div style={{maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box"}}><div style={{display: "flex", flexDirection: "column", gap: "24px", alignItems: "flex-start", maxWidth: "48ch"}}><h2 style={{fontSize: "clamp(32px,4vw,48px)", fontWeight: "800", color: "#1c1c1c"}}>Still hungry?</h2><p style={{margin: "0", fontSize: "18px", color: "#5a5650", textWrap: "pretty"}}>Try one of these popular spots, or give us a call and we will point you in the right direction.</p><div style={{display: "flex", flexWrap: "wrap", gap: "12px"}}><a className="btn" href="/" style={{background: "#f4e22c", color: "#1c1c1c"}}>Back To The Homepage</a><a className="btn" href="/menu" style={{background: "#c8102e", color: "#ffffff"}}>View The Menu</a><a className="btn" href="/contact" style={{background: "transparent", color: "#1c1c1c", boxShadow: "inset 0 0 0 2px #1c1c1c"}}>Contact Us</a></div></div></div></section>
      <SiteFooter />
    </div>
  );
}
