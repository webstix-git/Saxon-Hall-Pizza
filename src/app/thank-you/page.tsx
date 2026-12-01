import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Thank You | Saxon Hall Pizza",
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
<section className="page-hero"><div style={{maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%"}}><div style={{display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px"}}><div style={{fontSize: "13px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c"}}>Contact</div><h1 style={{fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px"}}>Thank You</h1><p style={{margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch"}}>Message received. We got your note and will get back to you as soon as we can.</p></div></div></section><nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{background: "#faf6ea"}}><div className="wrap" style={{display: "flex", flexWrap: "wrap", alignItems: "center"}}><a href="/">Home</a><span className="sep">/</span><a href="/contact">Contact Us</a><span className="sep">/</span><span className="current">Thank You</span></div></nav><section style={{background: "#faf6ea", padding: "72px 0 96px"}}><div style={{maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box"}}><div style={{background: "#ffffff", borderRadius: "22px", padding: "40px", boxShadow: "0 0 0 1px #e4dcc3", maxWidth: "640px", display: "flex", flexDirection: "column", gap: "18px"}}><div style={{fontSize: "13px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#c8102e"}}>Message received</div><h2 style={{fontSize: "clamp(32px,4vw,48px)", fontWeight: "800", color: "#1c1c1c"}}>Thanks for reaching out</h2><p style={{margin: "0", fontSize: "18px", color: "#5a5650", textWrap: "pretty"}}>Whether you are planning a hall rental, asking about bingo night, or just saying hello, we are glad you wrote. Most guests hear back within a day.</p><div style={{display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px"}}><a className="btn" href="/" style={{background: "#f4e22c", color: "#1c1c1c"}}>Back To The Homepage</a><a className="btn" href="tel:5074824255" style={{background: "#1a1a1a", color: "#f4e22c"}}>Call 507-482-4255</a></div></div></div></section>
      <SiteFooter />
    </div>
  );
}
