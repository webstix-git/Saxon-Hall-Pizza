import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "AI Policy | Saxon Hall Pizza",
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
<section className="page-hero"><div style={{maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%"}}><div style={{display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px"}}><div style={{fontSize: "13px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c"}}>AI Policy</div><h1 style={{fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px"}}>AI Policy</h1><p style={{margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch"}}>How we use artificial intelligence responsibly while keeping people in charge of the work.</p></div></div></section><nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{background: "#faf6ea"}}><div className="wrap" style={{display: "flex", flexWrap: "wrap", alignItems: "center"}}><a href="/">Home</a><span className="sep">/</span><span className="current">AI Policy</span></div></nav><section style={{background: "#faf6ea", padding: "56px 0 96px"}}><div style={{maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box"}} className="prose"><p style={{margin: "0 0 28px", fontSize: "16px", color: "#5a5650"}}>Last updated: November 26, 2026</p>
<div style={{display: "flex", flexDirection: "column", gap: "28px"}}>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>Our Approach</h2><p style={{margin: "0", color: "#5a5650"}}>At Saxon Hall Pizza, our business is built on made from scratch pizza, a friendly bar, and a hall that brings Brownsville together. We may use artificial intelligence (AI) tools to help our team work more efficiently, but people remain responsible for the food, prices, and service you receive.</p></div>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>How We Use AI</h2><ul style={{margin: "0", paddingLeft: "20px", color: "#5a5650", display: "flex", flexDirection: "column", gap: "8px"}}><li>Drafting and editing website and marketing content</li><li>Organizing internal notes, schedules, and routine tasks</li><li>Summarizing publicly available information for staff reference</li></ul><p style={{margin: "12px 0 0", color: "#5a5650"}}>Everything produced with the help of AI is reviewed by a member of our team before it is used.</p></div>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>What We Do Not Use AI For</h2><ul style={{margin: "0", paddingLeft: "20px", color: "#5a5650", display: "flex", flexDirection: "column", gap: "8px"}}><li>Final menu pricing or hall rental quotes without review by our staff</li><li>Food safety or kitchen decisions that have not been checked by our team</li><li>Pretending to be a person when you are talking with an automated tool</li></ul></div>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>Accuracy</h2><p style={{margin: "0", color: "#5a5650"}}>Menu items, hours, event dates, and hall rental details are confirmed by our staff. If you notice information on our website that looks wrong, please let us know so we can correct it.</p></div>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>Your Information and AI Tools</h2><p style={{margin: "0", color: "#5a5650"}}>We do not enter guests' personal information into public AI tools. When we use AI services, we choose tools with appropriate privacy and security protections. See our <a className="content-link" href="/privacy-policy">Privacy Policy</a> for how we handle personal information.</p></div>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>AI Assistants and Our Website</h2><p style={{margin: "0", color: "#5a5650"}}>Search engines and AI assistants may read the public pages of our website. To help them describe our business accurately, we publish an <a className="content-link" href="/ai-readiness">AI Readiness Service Index</a> with a plain summary of who we are and what we offer.</p></div>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>Changes to This Policy</h2><p style={{margin: "0", color: "#5a5650"}}>We will update this policy as our use of AI changes. The "Last updated" date shows when it was last changed.</p></div>
<div><h2 style={{fontSize: "36px", fontWeight: "800", color: "#1c1c1c", marginBottom: "10px"}}>Questions</h2><p style={{margin: "0", color: "#5a5650"}}>If you have questions about how we use AI, contact us:</p><p style={{margin: "12px 0 0", color: "#1c1c1c", fontWeight: "700"}}>Saxon Hall Pizza<br /><a className="content-link" href="https://maps.google.com/?q=702+Main+St,+Brownsville,+MN+55919" target="_blank" rel="noopener">702 Main St., Brownsville, MN 55919</a><br />Phone: <a className="content-link" href="tel:5074824255">507-482-4255</a><br />Email: <a className="content-link" href="mailto:saxon_hall@hotmail.com">saxon_hall@hotmail.com</a></p></div>
</div>
<div style={{marginTop: "40px"}}><a className="btn" href="/" style={{background: "#f4e22c", color: "#1c1c1c"}}>Back To Home</a></div></div></section>
      <SiteFooter />
    </div>
  );
}
