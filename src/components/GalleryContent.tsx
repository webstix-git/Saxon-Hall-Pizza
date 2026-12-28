"use client";

import SiteImage from "@/components/SiteImage";
import { GALLERY_ITEMS, type GalleryCat } from "@/lib/galleryData";
import { useState } from "react";

const TABS: { id: GalleryCat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pizza", label: "Pizza" },
  { id: "apps", label: "Appetizers & More" },
  { id: "drinks", label: "Drinks" },
  { id: "hall", label: "Hall & Bar" },
];

export default function GalleryContent() {
  const [filter, setFilter] = useState<GalleryCat>("all");
  const visible = filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.cat === filter);

  return (
    <>
      <section className="page-hero" style={{backgroundImage: "url('/assets/bar-service.webp')"}}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Gallery</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Gallery</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>A look at the pizza, the plates, the bar, and the hall.</p>
          </div>
        </div>
      </section>
      <nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{ background: "#faf6ea" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
          <a href="/">Home</a>
          <span className="sep">/</span>
          <span className="current">Gallery</span>
        </div>
      </nav>
      <section id="gallery" style={{ background: "#faf6ea", padding: "40px 0 88px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#c8102e" }}>Gallery</div>
            <h2 style={{ fontSize: "clamp(34px,4.6vw,56px)", fontWeight: "800", color: "#1c1c1c" }}>From the kitchen & the bar</h2>
            <p style={{ margin: "0", fontSize: "18px", color: "#5a5650", maxWidth: "62ch" }}><a className="content-link" href="/menu#specialty">Pizza</a>, <a className="content-link" href="/menu#appetizers">appetizers</a>, <a className="content-link" href="/menu#drinks">drinks</a>, and nights at the hall, all in one place to browse.</p>
          </div>
          <nav className="gallery-tabs" aria-label="Gallery categories">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`gallery-tab${filter === tab.id ? " is-active" : ""}`}
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
          <div className="gallery-grid" id="gallery-grid">
            {visible.map((item) => (
              <button
                key={item.src}
                type="button"
                className="gallery-item card"
                data-gallery-item
                data-cat={item.cat}
                data-full={item.src}
                data-alt={item.alt}
                aria-label={`Open image: ${item.alt}`}
                style={{ position: "relative", overflow: "hidden", borderRadius: "14px", aspectRatio: "1/1", background: "#262626", width: "100%", cursor: "pointer", padding: "0", border: "0" }}
              >
                <SiteImage
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 420px"
                  src={item.src}
                  alt={item.alt}
                  style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-banner" style={{backgroundImage: "url('/assets/hall-upstairs.webp')"}}><div className="cta-banner-inner"><h2>Taste it in person</h2><p>Come in for pizza, a cold drink, or ask about renting the hall for your next private gathering.</p><div className="cta-banner-actions"><a className="btn" href="tel:5074824255" style={{background: "#f4e22c", color: "#1c1c1c"}}>Call 507-482-4255</a><a className="btn" href="/menu" style={{background: "transparent", color: "#ffffff", boxShadow: "inset 0 0 0 2px #ffffff"}}>View The Menu</a><a className="btn" href="/hall-rental" style={{background: "transparent", color: "#ffffff", boxShadow: "inset 0 0 0 2px #ffffff"}}>Hall Rental Details</a></div></div></section>
    </>
  );
}
