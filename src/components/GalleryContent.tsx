"use client";

import { useState } from "react";

type GalleryCat = "all" | "pizza" | "apps" | "drinks" | "hall";

type GalleryItem = {
  cat: Exclude<GalleryCat, "all">;
  src: string;
  alt: string;
};

const TABS: { id: GalleryCat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pizza", label: "Pizza" },
  { id: "apps", label: "Appetizers & More" },
  { id: "drinks", label: "Drinks" },
  { id: "hall", label: "Hall & Bar" },
];

const ITEMS: GalleryItem[] = [
  { cat: "pizza", src: "/assets/05556706c93acb56581d17f3a3bca32c.jpg", alt: "Taco pizza with lettuce and crushed nacho chips" },
  { cat: "pizza", src: "/assets/b7f048a65d2f5febdfa06e6c8043db49.jpg", alt: "Seafood pizza with shrimp and crab" },
  { cat: "apps", src: "/assets/35535efa90ec0e649b6e15498bdb896a.jpg", alt: "Golden calzone with dipping sauces" },
  { cat: "apps", src: "/assets/417705baa457c1ee1f30c7c95ce7f6b3.jpg", alt: "Saxon Tots with sauerkraut and sauce" },
  { cat: "apps", src: "/assets/0ce03b506ff0cc99ab753516af698d3b.jpg", alt: "Fried cheese curds in a checkered basket" },
  { cat: "pizza", src: "/assets/ee3ed23a7d3ee516fbcd8f55f6d9534d.jpg", alt: "Taco pizza with lettuce and tomato" },
  { cat: "pizza", src: "/assets/320f5457c3952327e8ead38ee9c8524b.jpg", alt: "Personal pizza with soda and chips" },
  { cat: "pizza", src: "/assets/f7705f62f34b683349c37cdffa0b8250.jpg", alt: "Chicken and jalapeño pizza on a peel" },
  { cat: "drinks", src: "/assets/a758e865d82bb29229def3e07e70c46d.jpg", alt: "Garnished drink in a Saxon Hall cup" },
  { cat: "drinks", src: "/assets/87c3f8064cc335bb70d399ffe08e7a85.jpg", alt: "Garnished drink in a blue Saxon Hall cup" },
  { cat: "drinks", src: "/assets/6248ff06fc99e9ddcbcfbd2040c2c98d.jpg", alt: "Garnished drink with cheese and olive skewer" },
  { cat: "pizza", src: "/assets/8a872b8e696fdbb6a74c631e53634850.jpg", alt: "Taco pizza with two salsa cups" },
  { cat: "hall", src: "/assets/hall-upstairs.jpg", alt: "Upstairs hall with picnic tables, stone walls, and timber beams" },
  { cat: "hall", src: "/assets/bar-area.jpg", alt: "Saxon Hall bar with stools, liquor shelves, and stone wall" },
  { cat: "hall", src: "/assets/hall-entry.jpg", alt: "Hall seating area with pull tabs and dartboard" },
  { cat: "hall", src: "/assets/beer-garden.jpg", alt: "Outdoor beer garden patio with picnic tables and umbrellas" },
  { cat: "hall", src: "/assets/exterior-front.jpg", alt: "Sachsen Halle exterior with patio seating" },
  { cat: "hall", src: "/assets/bar-service.jpg", alt: "Behind the bar with taps, ice well, and dining area beyond" },
  { cat: "hall", src: "/assets/exterior-sign.webp", alt: "Saxon Hall Pizza and Pub exterior with hanging sign" },
  { cat: "hall", src: "/assets/bar-corner.webp", alt: "Bar corner with high-top tables and stools under timber beams" },
  { cat: "drinks", src: "/assets/drinks-taps.jpg", alt: "Beer taps and Saxon Hall growler on the bar" },
  { cat: "drinks", src: "/assets/drinks-growler.jpg", alt: "Saxon Hall branded growler on the bar" },
  { cat: "drinks", src: "/assets/drinks-pink-cup.jpg", alt: "Pink specialty drink in a Saxon Hall cup" },
  { cat: "drinks", src: "/assets/drink-bloody-mary.jpg", alt: "Bloody Mary with celery and a loaded garnish skewer" },
  { cat: "drinks", src: "/assets/drink-root-beer-float.jpg", alt: "Root beer float with vanilla ice cream and a cherry" },
  { cat: "drinks", src: "/assets/drink-spring-grove-sodas.jpg", alt: "Spring Grove sodas, mason jars, and a pizza box" },
  { cat: "drinks", src: "/assets/drink-to-go-carrier.jpg", alt: "To-go drink carrier with cocktails and mini vodka bottles" },
  { cat: "drinks", src: "/assets/drink-orange-cup-pineapple.jpg", alt: "Drink in an orange Saxon Hall cup with pineapple garnish" },
  { cat: "drinks", src: "/assets/drink-chocolate-martini.jpg", alt: "Chocolate martini with cherries in a martini glass" },
  { cat: "pizza", src: "/assets/pizza-party-cut.jpg", alt: "Party-cut pizza with sausage, olives, and peppers" },
  { cat: "hall", src: "/assets/beer-pit-night.jpg", alt: "Crowded beer garden patio at night with live music" },
  { cat: "hall", src: "/assets/entertainment-darts.jpg", alt: "Electronic dartboards along the stone wall" },
  { cat: "hall", src: "/assets/beer-garden-string-lights.jpg", alt: "Beer garden patio at night under string lights" },
  { cat: "hall", src: "/assets/live-music-band.jpg", alt: "Live band performing inside Saxon Hall" },
];

export default function GalleryContent() {
  const [filter, setFilter] = useState<GalleryCat>("all");
  const visible = filter === "all" ? ITEMS : ITEMS.filter((item) => item.cat === filter);

  return (
    <>
      <section className="page-hero" style={{backgroundImage: "url('/assets/bar-service.jpg')"}}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Gallery</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Gallery</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>A look at the pizza, the plates, the bar, and the beer garden.</p>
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
            <p style={{ margin: "0", fontSize: "18px", color: "#5a5650", maxWidth: "62ch" }}>Pizza, appetizers, drinks, and nights at the hall, all in one place to browse.</p>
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
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: "#f4e22c", padding: "56px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center" }}>
            <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              <h2 style={{ fontSize: "clamp(34px,4.6vw,52px)", fontWeight: "800", color: "#1c1c1c" }}>Taste it in person</h2>
              <p style={{ margin: "0", fontSize: "18px", color: "#1c1c1c", maxWidth: "46ch" }}>Come in for pizza, a cold drink, or ask about renting the hall for your next private gathering.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a className="btn" href="tel:5074824255" style={{ background: "#1c1c1c", color: "#f4e22c" }}>Call 507-482-4255</a>
              <a className="btn" href="/hall-rental" style={{ background: "transparent", color: "#1c1c1c", boxShadow: "inset 0 0 0 2px #1c1c1c" }}>Hall Rental Details</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
