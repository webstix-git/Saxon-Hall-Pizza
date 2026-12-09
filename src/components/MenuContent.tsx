"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Pizza = {
  name: string;
  desc: string;
  p12: number;
  p16: number;
  tag?: string;
  img?: string;
};

const money = (n: number) => `$${n.toFixed(2)}`;

const splitTwo = <T,>(arr: T[]): [T[], T[]] => {
  const mid = Math.ceil(arr.length / 2);
  return [arr.slice(0, mid), arr.slice(mid)];
};

const PIZZAS: Pizza[] = [
  { name: "Garlic Cheese Pizza w/ Sauce", desc: "", p12: 12.5, p16: 18 },
  { name: "Bacon Cheeseburger", desc: "Homemade Italian sauce, hamburger, bacon, onion, pickles, and tomato", p12: 16, p16: 24 },
  { name: "Meat Lover", desc: "Pepperoni, sausage, Canadian bacon, bacon, hamburger, and kielbasa", p12: 16.5, p16: 24.5 },
  { name: "Deluxe", desc: "Sausage, pepperoni, mushrooms, onions, green peppers, and black olives", p12: 16.25, p16: 23.75 },
  { name: "Saxon Supreme", desc: "Pepperoni, onion, peppers, tomato & pineapple", p12: 15.25, p16: 22.75 },
  { name: "BBQ Chicken", desc: "BBQ sauce base, chicken, bacon & onion", p12: 13.75, p16: 20.5 },
  { name: "Chicken Alfredo", desc: "Alfredo base, chicken, bacon, red pepper and mushroom", p12: 14.75, p16: 21.5 },
  { name: "The Everything", desc: "All 18 toppings!!!", p12: 29.5, p16: 39.75, tag: "All 18 toppings" },
  { name: "Veggie", desc: "Onion, peppers, mushrooms, black olives, green olives & tomatoes", p12: 15.75, p16: 23.5, tag: "Meatless" },
  { name: "Hawaiian", desc: "Canadian bacon, red pepper & pineapple", p12: 14, p16: 20.25 },
  { name: "German Sherman", desc: "Canadian bacon, kielbasa, onions, sauerkraut, cheese, & brown mustard drizzled on top", p12: 17.75, p16: 26.75 },
  { name: "Taco Pizza", desc: "Taco sauce, seasoned beef, black olives, tomatoes, lettuce, and nacho chips", p12: 17.25, p16: 26 },
  { name: "Seafood Pizza", desc: "", p12: 17, p16: 27 },
  { name: "Chicken Bacon Ranch", desc: "Ranch base, chicken, bacon, tomatoes, green peppers", p12: 16.25, p16: 23.5 },
  { name: "Mediterranean", desc: "Chicken, onion, tomatoes, bacon, black olives", p12: 16.25, p16: 23.5 },
];

const TOPPINGS = [
  "Homemade Italian Sausage", "Pepperoni", "Hamburger", "Canadian Bacon", "Bacon", "Chicken", "Kielbasa",
  "Onions", "Red Peppers", "Green Peppers", "Green or Black Olives", "Mushrooms", "Pineapple", "Sauerkraut",
  "Tomatoes", "Pickles", "Jalapeños",
];

type DrinkItem = { name: string; note?: string };
type DrinkGroup = { id: string; title: string; items: DrinkItem[] };

const DRINK_GROUPS: DrinkGroup[] = [
  {
    id: "drinks-cans",
    title: "Cans",
    items: [
      "Bud Light", "Budweiser", "Busch Light", "Busch NA", "Goose Island IPA", "Goose 312", "Bud Light Chelada",
      "Bud Light Seltzer Black Cherry", "Export Light", "Keystone Light", "Miller Light", "Miller 64", "Hamm's",
      "Coors Light", "Old Milwaukee", "PBR", "Down Town Brown",
    ].map((name) => ({ name })),
  },
  {
    id: "drinks-bottles",
    title: "Bottles",
    items: [
      "Michelob Golden Light", "Michelob Ultra", "Bud Select 55", "Bud Light Lime", "Heineken", "Rolling Rock",
      "Stella Artois", "Stella Cidre", "Corona", "Corona Light", "St. Pauli Girl", "Beck's", "Guinness",
      "Honey Weiss", "Leinenkugel's Original", "Grain Belt Premium", "Grain Belt Nordeast", "Coors Original",
      "Miller High Life", "Miller High Life Light", "Downtown Brown", "Blue Moon", "Newcastle", "Pilsner Urquell",
      "Redd's Apple Ale", "Angry Orchard", "Sam Adams Boston Lager",
      { name: "Pearl Street Brewery", note: "Shitty Light, Linalool, Me Myself and IPA, and seasonals" },
    ].map((d) => (typeof d === "string" ? { name: d } : d)),
  },
  {
    id: "drinks-specialties",
    title: "Specialties",
    items: [
      "Mike's Hard Lemonade", "Mike's Hard Cranberry", "Mike's Hard Strawberry", "Mike's Hard Blackberry",
      "Henry's Hard Grape", "Henry's Hard Orange Soda", "White Claw Variety", "High Noon Varieties",
      "Twisted Tea Varieties", "Gluten Free Beer Variety",
    ].map((name) => ({ name })),
  },
  {
    id: "drinks-wine",
    title: "Wine",
    items: ["Merlot", "Cabernet", "Pinot Grigio", "White Zinfandel", "Chardonnay", "Moscato", "Riesling"].map((name) => ({ name })),
  },
  {
    id: "drinks-soda",
    title: "Soda",
    items: [
      "Pepsi", "Diet Pepsi", "Mountain Dew", "Diet Mountain Dew", "Diet A&W", "Dr. Pepper", "Coke", "Diet Coke",
      "Diet Caffeine Free Coke", "7-Up", "Diet 7-Up", "Lemonade", "Spring Grove Variety", "1919 Root Beer On Tap",
      "Ginger Ale", "Iced Tea Variety",
    ].map((name) => ({ name })),
  },
];

const APPETIZERS: { name: string; price: number; note?: string }[] = [
  { name: "Top of the Rock Crab Rangoon's", price: 8 },
  { name: "Pickle Fries", price: 6 },
  { name: "Chicken Tender Strips", price: 6 },
  { name: "Jumbo Saxon Tots", price: 5, note: "Stuffed with cheddar, chives and bacon" },
  { name: "Broccoli Bites", price: 6 },
  { name: "Jalapeño Poppers", price: 6, note: "Stuffed with cream cheese" },
  { name: "Mini Tacos", price: 5 },
  { name: "Bread Sticks", price: 5 },
  { name: "Onion Rings", price: 6 },
  { name: "Pound of Wings", price: 11 },
  { name: "White Cheddar Curds", price: 8 },
  { name: "Fries", price: 5 },
];

const SAUCES = [
  "Buffalo", "BBQ", "Roasted Garlic", "Blue Cheese", "Sweet Asian", "Ranch",
  "Honey Mustard", "Chipotle Mayo", "Jalapeño Ranch", "Chipotle Ranch",
];

const SECTION_IDS = [
  "appetizers",
  "specialty",
  "thin-crust",
  "calzone",
  "toppings",
  "drinks",
  ...DRINK_GROUPS.map((g) => g.id),
];

export default function MenuContent() {
  const [query, setQuery] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [active, setActive] = useState("appetizers");
  const catsRef = useRef<HTMLDivElement | null>(null);

  const q = query.trim().toLowerCase();
  const match = (s: string) => !q || s.toLowerCase().includes(q);
  const matchAny = (...parts: string[]) => match(parts.filter(Boolean).join(" "));

  const pizzas = useMemo(
    () => PIZZAS.filter((p) => matchAny(p.name, p.desc, p.tag || "", "pizza", "specialty pizzas")),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q]
  );

  const drinkGroups = useMemo(() => {
    return DRINK_GROUPS.map((g) => {
      const groupHit = matchAny(g.title, "drink", "drinks", "bar");
      const items = groupHit
        ? g.items
        : g.items.filter((d) => matchAny(d.name, d.note || ""));
      return { ...g, items };
    }).filter((g) => g.items.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const drinkById = (id: string) => drinkGroups.find((g) => g.id === id);

  const appetizers = useMemo(
    () => APPETIZERS.filter((a) => matchAny(a.name, a.note || "", "appetizer", "appetizers", "apps", "anytime")),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q]
  );

  const saucesHit = useMemo(
    () => SAUCES.filter((s) => matchAny(s, "sauce", "sauces")),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q]
  );

  const toppingsHit = useMemo(
    () => TOPPINGS.filter((t) => matchAny(t, "topping", "toppings")),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q]
  );

  const showThinCrust = !q || matchAny("thin crust", "cheese", "extra cheese", "take n bake", "build your own", "pizza");
  const showCalzone = !q || matchAny("calzone", "build your own");
  const showToppings = toppingsHit.length > 0;
  const buildHit = showThinCrust || showCalzone || showToppings;

  const showSpecialty = pizzas.length > 0;
  const showApps = appetizers.length > 0 || saucesHit.length > 0;
  const showDrinks = drinkGroups.length > 0;
  const noResults = !showSpecialty && !buildHit && !showApps && !showDrinks;
  const [pizzaLeft, pizzaRight] = splitTwo(pizzas);
  const cansGroup = drinkById("drinks-cans");
  const specialtiesGroup = drinkById("drinks-specialties");
  const bottlesGroup = drinkById("drinks-bottles");
  const wineGroup = drinkById("drinks-wine");
  const sodaGroup = drinkById("drinks-soda");
  const [bottleLeft, bottleRight] = splitTwo(bottlesGroup?.items || []);

  useEffect(() => {
    const onScroll = () => {
      let cur = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 220) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const container = catsRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(".menu-cat.is-active");
    if (!activeEl) return;
    const targetLeft = activeEl.offsetLeft - (container.clientWidth - activeEl.offsetWidth) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [active]);

  const navFood = [
    showApps ? { id: "appetizers", label: "Appetizers", count: String(appetizers.length) } : null,
    showSpecialty ? { id: "specialty", label: "Pizza", count: String(pizzas.length) } : null,
    showThinCrust ? { id: "thin-crust", label: "Thin Crust Pizza", count: "" } : null,
    showCalzone ? { id: "calzone", label: "Calzone", count: "" } : null,
    showToppings ? { id: "toppings", label: "Toppings", count: String(toppingsHit.length) } : null,
  ].filter(Boolean) as { id: string; label: string; count: string }[];

  const navDrinks = drinkGroups.map((g) => ({ id: g.id, label: g.title, count: String(g.items.length) }));

  const downloadMenu = useCallback(async () => {
    if (downloading) return;
    setDownloading(true);

    const esc = (s: string) =>
      s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    const appRows = APPETIZERS.map(
      (a) =>
        `<div class="item"><div class="item-top"><span class="name">${esc(a.name)}</span><span class="price">${money(a.price)}</span></div>${
          a.note ? `<div class="desc">${esc(a.note)}</div>` : ""
        }</div>`
    ).join("");

    const pizzaRows = PIZZAS.map(
      (p) =>
        `<div class="item"><div class="item-top"><span class="name">${esc(p.name)}</span><span class="prices"><span>${money(p.p12)}</span><span>${money(
          p.p16
        )}</span></span></div>${
          p.desc || p.tag
            ? `<div class="desc">${esc([p.desc, p.tag].filter(Boolean).join(" · "))}</div>`
            : ""
        }</div>`
    ).join("");

    const toppingChips = TOPPINGS.map((x) => `<span class="chip">${esc(x)}</span>`).join("");
    const sauceChips = SAUCES.map((x) => `<span class="chip chip-accent">${esc(x)}</span>`).join("");

    const drinkBlocks = DRINK_GROUPS.map((g) => {
      const names = g.items.map((d) => (d.note ? `${esc(d.name)} <em>(${esc(d.note)})</em>` : esc(d.name))).join(" · ");
      return `<div class="drink-block"><div class="drink-title">${esc(g.title)}</div><div class="drink-list">${names}</div></div>`;
    }).join("");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Saxon Hall Pizza Menu</title>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Figtree:wght@400;600;700;800&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: 'Figtree', system-ui, sans-serif;
    color: #1c1c1c;
    background: #f3ebda;
  }
  .sheet {
    width: 816px;
    padding: 22px 26px 18px;
    background:
      radial-gradient(circle at 12% 18%, rgba(200,16,46,.05), transparent 42%),
      radial-gradient(circle at 88% 72%, rgba(244,226,44,.08), transparent 40%),
      repeating-linear-gradient(0deg, rgba(90,70,40,.03) 0 1px, transparent 1px 3px),
      #f3ebda;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    align-items: start;
  }
  .col { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
  .brand { text-align: center; padding: 4px 8px 8px; }
  .brand-mark {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 42px;
    line-height: .9;
    letter-spacing: .02em;
    text-transform: uppercase;
    color: #c8102e;
  }
  .brand-sub {
    margin-top: 4px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: #5a5650;
  }
  .brand-pill {
    margin: 8px auto 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 22px;
    padding: 0 12px;
    border-radius: 999px;
    background: #1a1a1a;
    color: #f4e22c;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  .sec-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 8px;
    margin-bottom: 6px;
  }
  .sec-title {
    margin: 0;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 28px;
    line-height: .95;
    letter-spacing: .02em;
    text-transform: uppercase;
    color: #5a6b3a;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    min-height: 18px;
    padding: 0 8px;
    border-radius: 999px;
    background: #1a1a1a;
    color: #ffffff;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: .04em;
    text-transform: uppercase;
  }
  .box {
    border: 2px solid #1a1a1a;
    border-radius: 14px;
    padding: 10px 12px 12px;
    background: rgba(255,255,255,.55);
  }
  .box-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    background: #c8102e;
    color: #ffffff;
    border-radius: 8px;
    padding: 6px 10px;
    margin: -2px -2px 8px;
  }
  .box-head h2 {
    margin: 0;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 22px;
    line-height: 1;
    letter-spacing: .04em;
    text-transform: uppercase;
    color: #ffffff;
  }
  .box-head .hint {
    font-size: 10px;
    font-weight: 700;
    color: #f4e22c;
    text-transform: uppercase;
    letter-spacing: .04em;
  }
  .size-row {
    display: flex;
    justify-content: flex-end;
    gap: 18px;
    margin: 0 0 4px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 12px;
    letter-spacing: .06em;
    text-transform: uppercase;
    color: #1c1c1c;
  }
  .size-row span { min-width: 3.4ch; text-align: right; }
  .item { padding: 3px 0; border-bottom: 1px solid rgba(28,28,28,.1); }
  .item:last-child { border-bottom: 0; }
  .item-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
  .name {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 13px;
    letter-spacing: .02em;
    text-transform: uppercase;
    color: #1a1a1a;
    line-height: 1.15;
  }
  .price, .prices {
    flex: none;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 13px;
    color: #c8102e;
    font-variant-numeric: tabular-nums;
  }
  .prices { display: flex; gap: 18px; }
  .prices span { min-width: 3.4ch; text-align: right; }
  .desc { margin-top: 1px; font-size: 10px; line-height: 1.3; color: #5a5650; }
  .build-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 12px; }
  .build-card h3 {
    margin: 0 0 4px;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 16px;
    text-transform: uppercase;
    color: #c8102e;
  }
  .build-row {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 0;
  }
  .build-row .prices { color: #c8102e; font-size: 12px; }
  .note { margin-top: 4px; font-size: 9px; color: #5a5650; font-style: italic; }
  .chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
  .chip {
    display: inline-flex;
    align-items: center;
    min-height: 16px;
    padding: 0 7px;
    border-radius: 999px;
    background: #efe6c8;
    color: #1c1c1c;
    font-size: 9px;
    font-weight: 700;
  }
  .chip-accent { background: #c8102e; color: #ffffff; }
  .drink-block { margin-top: 6px; }
  .drink-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 800;
    font-size: 14px;
    text-transform: uppercase;
    color: #c8102e;
    letter-spacing: .04em;
    border-bottom: 1.5px solid #c8102e;
    padding-bottom: 2px;
    margin-bottom: 3px;
  }
  .drink-list { font-size: 10px; line-height: 1.35; color: #3a3630; }
  .drink-list em { font-style: italic; color: #5a5650; }
  .footer-bar {
    margin-top: 4px;
    background: #1a1a1a;
    color: #ffffff;
    border-radius: 10px;
    padding: 8px 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .06em;
    text-transform: uppercase;
  }
  .footer-bar .yellow { color: #f4e22c; }
  .foot-note { text-align: center; font-size: 9px; color: #5a5650; margin-top: 2px; }
</style>
</head>
<body>
  <div class="sheet" id="menu-sheet">
    <div class="grid">
      <div class="col">
        <section>
          <div class="sec-head">
            <h2 class="sec-title">Appetizers</h2>
            <span class="pill">anytime favorites</span>
          </div>
          ${appRows}
          <div class="note">1 sauce per order. $.50 for each extra sauce.</div>
          <div class="chips">${sauceChips}</div>
        </section>

        <section class="box">
          <div class="box-head">
            <h2>Build Your Own</h2>
            <span class="hint">Scratch-made dough</span>
          </div>
          <div class="build-grid">
            <div class="build-card">
              <h3>Thin Crust Pizza</h3>
              <div class="size-row"><span>12"</span><span>16"</span></div>
              <div class="build-row"><span>Cheese</span><span class="prices"><span>$11.00</span><span>$16.00</span></span></div>
              <div class="build-row"><span>Extra cheese</span><span class="prices"><span>$1.75</span><span>$2.50</span></span></div>
              <div class="build-row"><span>Additional toppings</span><span class="prices"><span>$1.00</span><span>$1.50</span></span></div>
              <div class="note">"Take N Bake" available except The Everything.</div>
            </div>
            <div class="build-card">
              <h3>Calzone</h3>
              <div class="size-row"><span>12"</span></div>
              <div class="build-row"><span>Cheese</span><span class="price">$8.75</span></div>
              <div class="build-row"><span>Extra cheese</span><span class="price">$1.75</span></div>
              <div class="build-row"><span>Additional toppings</span><span class="price">$1.00</span></div>
              <div class="note">Maximum of 5 toppings.</div>
            </div>
          </div>
          <div style="margin-top:8px">
            <div class="sec-head"><h2 class="sec-title" style="font-size:20px;color:#1a1a1a">Toppings</h2></div>
            <div class="chips">${toppingChips}</div>
          </div>
        </section>
      </div>

      <div class="col">
        <div class="brand">
          <div class="brand-mark">Saxon Hall<br />Pizza &amp; Pub</div>
          <div class="brand-sub">19 Years · Brownsville, MN</div>
          <div class="brand-pill">Homemade dough, sauce &amp; sausage</div>
        </div>

        <section class="box">
          <div class="box-head">
            <h2>Specialty Pizza</h2>
            <span class="hint">12" &amp; 16"</span>
          </div>
          <div class="size-row"><span>12"</span><span>16"</span></div>
          ${pizzaRows}
        </section>

        <section class="box">
          <div class="box-head">
            <h2>Drinks</h2>
            <span class="hint">Full bar</span>
          </div>
          ${drinkBlocks}
        </section>
      </div>
    </div>

    <div class="footer-bar">
      <span>702 Main St. Brownsville, MN 55919</span>
      <span class="yellow">507-482-4255</span>
      <span>saxonhallpizza.com</span>
      <span>Carry-out available</span>
    </div>
    <div class="foot-note">Prices subject to change. Ask about current specials, bingo, and meat raffles.</div>
  </div>
</body>
</html>`;

    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.cssText = "position:fixed;left:-10000px;top:0;width:900px;height:1200px;opacity:0;pointer-events:none;border:0;";
    document.body.appendChild(iframe);

    try {
      const doc = iframe.contentDocument;
      if (!doc) throw new Error("Could not access menu document");
      doc.open();
      doc.write(html);
      doc.close();

      // Wait for fonts/layout
      await new Promise<void>((resolve) => {
        const done = () => resolve();
        if (doc.fonts?.ready) doc.fonts.ready.then(done).catch(done);
        else setTimeout(done, 400);
        setTimeout(done, 1200);
      });
      await new Promise((r) => setTimeout(r, 200));

      const sheet = doc.getElementById("menu-sheet");
      if (!sheet) throw new Error("Menu sheet missing");

      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const canvas = await html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#f3ebda",
        logging: false,
        windowWidth: 900,
      });

      const img = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "letter" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const margin = 18;
      const maxW = pageW - margin * 2;
      const maxH = pageH - margin * 2;
      const ratio = Math.min(maxW / canvas.width, maxH / canvas.height);
      const drawW = canvas.width * ratio;
      const drawH = canvas.height * ratio;
      const x = (pageW - drawW) / 2;
      const y = margin;
      pdf.addImage(img, "JPEG", x, y, drawW, drawH, undefined, "FAST");
      pdf.save("saxon-hall-menu.pdf");
    } catch (err) {
      console.error(err);
      alert("Sorry — the menu PDF could not be generated. Please try again.");
    } finally {
      iframe.remove();
      setDownloading(false);
    }
  }, [downloading]);

  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('/assets/saxon-hall-interior.jpg')" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Menu</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Our&nbsp;Menu</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>
              Made from scratch pizza, anytime appetizers, and a full bar, all at fair, affordable&nbsp;prices.
            </p>
          </div>
        </div>
      </section>

      <nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{ background: "#faf6ea" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
          <a href="/">Home</a>
          <span className="sep">/</span>
          <span className="current">Menu</span>
        </div>
      </nav>

      <div className="menu-page">
        <nav className="menu-cats-bar" aria-label="Menu categories">
          <div className="wrap menu-cats-wrap">
            <div className="menu-cats" ref={catsRef}>
              {[...navFood, ...navDrinks].map((n) => (
                <a key={n.id} href={`#${n.id}`} className={`menu-cat${active === n.id ? " is-active" : ""}`}>
                  <span>{n.label}</span>
                  {n.count ? <span className="menu-cat-count">{n.count}</span> : null}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="menu-page-inner">
          <aside className="menu-side">
            <div className="menu-side-box">
              <div className="menu-search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6157" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-4-4" />
                </svg>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search the menu"
                  aria-label="Search the menu"
                />
                {query ? (
                  <button type="button" className="menu-search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                    ×
                  </button>
                ) : null}
              </div>

              <nav className="menu-side-nav" aria-label="Menu sections">
                {navFood.length ? (
                  <div className="menu-side-group">
                    <div className="menu-side-title">Food</div>
                    {navFood.map((n) => (
                      <a key={n.id} href={`#${n.id}`} className={`menu-side-link${active === n.id ? " is-active" : ""}`}>
                        <span>{n.label}</span>
                        {n.count ? <span className="menu-side-count">{n.count}</span> : null}
                      </a>
                    ))}
                  </div>
                ) : null}
                {navDrinks.length ? (
                  <div className="menu-side-group">
                    <div className="menu-side-title">Drinks</div>
                    {navDrinks.map((n) => (
                      <a key={n.id} href={`#${n.id}`} className={`menu-side-link${active === n.id ? " is-active" : ""}`}>
                        <span>{n.label}</span>
                        {n.count ? <span className="menu-side-count">{n.count}</span> : null}
                      </a>
                    ))}
                  </div>
                ) : null}
              </nav>
              <button type="button" className="menu-download-btn" onClick={downloadMenu} disabled={downloading} aria-busy={downloading}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
                {downloading ? "Preparing PDF…" : "Download Menu"}
              </button>
            </div>
          </aside>

          <main className="menu-main">
            {showApps ? (
              <section id="appetizers" className="menu-section" aria-labelledby="apps-heading">
                <h2 id="apps-heading">Anytime Appetizers</h2>
                <div className="menu-apps-layout">
                  <div className="menu-apps-list">
                    {appetizers.map((a) => (
                      <div key={a.name} className="menu-app-row">
                        <div>
                          <div className="menu-app-name">{a.name}</div>
                          {a.note ? <div className="menu-note">{a.note}</div> : null}
                        </div>
                        <div className="menu-app-price">{money(a.price)}</div>
                      </div>
                    ))}
                    {saucesHit.length ? (
                      <div className="menu-sauces">
                        <h3>Sauces</h3>
                        <div className="menu-chip-row">
                          {saucesHit.map((s) => (
                            <span key={s} className="menu-chip menu-chip--accent">
                              {s}
                            </span>
                          ))}
                        </div>
                        <p className="menu-note" style={{ fontWeight: 700, color: "#1c1c1c" }}>1 sauce per order. $.50 for each extra sauce.</p>
                      </div>
                    ) : null}
                  </div>
                  <div className="menu-apps-media">
                    <img src="/assets/417705baa457c1ee1f30c7c95ce7f6b3.jpg" alt="Saxon Tots with dipping sauce" />
                    <img src="/assets/0ce03b506ff0cc99ab753516af698d3b.jpg" alt="Fried cheese curds" />
                  </div>
                </div>
              </section>
            ) : null}

            {showSpecialty ? (
              <section id="specialty" className="menu-panel" aria-labelledby="specialty-heading">
                <div className="menu-panel-head">
                  <h2 id="specialty-heading">Pizza</h2>
                </div>
                <div className="menu-panel-hero">
                  <img src="/assets/pizza-party-cut.jpg" alt="Fresh cut pizza ready to share" />
                </div>
                <div className="menu-panel-cols">
                  {[pizzaLeft, pizzaRight].map((col, colIdx) => (
                    <div key={colIdx} className="menu-panel-col">
                      <div className="menu-size-labels" aria-hidden={colIdx !== 0 ? true : undefined} aria-label={colIdx === 0 ? "Pizza sizes" : undefined}>
                        <span className="menu-size-spacer" aria-hidden="true" />
                        <span className="menu-panel-item-prices">
                          <span>12&quot;</span>
                          <span>16&quot;</span>
                        </span>
                      </div>
                      {col.map((p) => (
                        <div key={p.name} className="menu-panel-item">
                          <div className="menu-panel-item-title">
                            <span className="menu-panel-item-name">{p.name}</span>
                            <span className="menu-panel-item-prices">
                              <span className="menu-panel-price">{money(p.p12)}</span>
                              <span className="menu-panel-price">{money(p.p16)}</span>
                            </span>
                          </div>
                          {p.desc || p.tag ? (
                            <p className="menu-panel-item-desc">
                              {p.desc || p.tag}
                              {p.desc && p.tag ? ` · ${p.tag}` : ""}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {buildHit ? (
              <section id="build" className="menu-section" aria-labelledby="build-heading">
                <h2 id="build-heading">Build Your Own</h2>
                {(showThinCrust || showCalzone) ? (
                  <div className="menu-build-grid">
                    {showThinCrust ? (
                      <div id="thin-crust" className="menu-build-card">
                        <div className="menu-build-media">
                          <img src="/assets/320f5457c3952327e8ead38ee9c8524b.jpg" alt="Personal pizza with drink and chips" />
                        </div>
                        <div className="menu-build-body">
                          <div className="menu-build-head">
                            <h3>Thin Crust Pizza</h3>
                            <div className="menu-build-sizes">
                              <span>12&quot;</span>
                              <span>16&quot;</span>
                            </div>
                          </div>
                          <div className="menu-rows">
                            <div className="menu-row">
                              <span>Cheese</span>
                              <span className="menu-row-prices">
                                <span>$11.00</span>
                                <span>$16.00</span>
                              </span>
                            </div>
                            <div className="menu-row">
                              <span>Extra cheese</span>
                              <span className="menu-row-prices">
                                <span>$1.75</span>
                                <span>$2.50</span>
                              </span>
                            </div>
                            <div className="menu-row">
                              <span>Additional toppings</span>
                              <span className="menu-row-prices">
                                <span>$1.00</span>
                                <span>$1.50</span>
                              </span>
                            </div>
                          </div>
                          <p className="menu-note">&quot;Take N Bake&quot; available for thin crust pizza except for The Everything.</p>
                        </div>
                      </div>
                    ) : null}

                    {showCalzone ? (
                      <div id="calzone" className="menu-build-card">
                        <div className="menu-build-media">
                          <img src="/assets/35535efa90ec0e649b6e15498bdb896a.jpg" alt="Golden calzone with dipping sauces" />
                        </div>
                        <div className="menu-build-body">
                          <div className="menu-build-head">
                            <h3>Calzone</h3>
                            <div className="menu-build-sizes">
                              <span>12&quot;</span>
                            </div>
                          </div>
                          <div className="menu-rows">
                            <div className="menu-row">
                              <span>Cheese</span>
                              <span className="menu-row-price">$8.75</span>
                            </div>
                            <div className="menu-row">
                              <span>Extra cheese</span>
                              <span className="menu-row-price">$1.75</span>
                            </div>
                            <div className="menu-row">
                              <span>Additional toppings</span>
                              <span className="menu-row-price">$1.00</span>
                            </div>
                          </div>
                          <p className="menu-note">Maximum of 5 toppings.</p>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {showToppings ? (
                  <div id="toppings" className="menu-toppings">
                    <h3>Toppings</h3>
                    <div className="menu-chip-row">
                      {toppingsHit.map((t) => (
                        <span key={t} className="menu-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </section>
            ) : null}

            {showDrinks ? (
              <section id="drinks" className="menu-panel menu-panel--drinks" aria-labelledby="drinks-heading">
                <div className="menu-panel-head">
                  <h2 id="drinks-heading">Drinks</h2>
                </div>
                <div className="menu-panel-hero">
                  <img src="/assets/drinks-taps.jpg" alt="Beer taps and drinks at the bar" />
                </div>

                {(cansGroup || specialtiesGroup) ? (
                  <div className="menu-panel-cols">
                    {cansGroup ? (
                      <div id={cansGroup.id} className="menu-panel-col">
                        <h3 className="menu-panel-subhead">{cansGroup.title} <span className="menu-panel-count">{cansGroup.items.length}</span></h3>
                        {cansGroup.items.map((d) => (
                          <div key={d.name} className="menu-panel-item">
                            <div className="menu-panel-item-title">{d.name}</div>
                          </div>
                        ))}
                      </div>
                    ) : <div />}
                    {specialtiesGroup ? (
                      <div id={specialtiesGroup.id} className="menu-panel-col">
                        <h3 className="menu-panel-subhead">{specialtiesGroup.title} <span className="menu-panel-count">{specialtiesGroup.items.length}</span></h3>
                        {specialtiesGroup.items.map((d) => (
                          <div key={d.name} className="menu-panel-item">
                            <div className="menu-panel-item-title">{d.name}</div>
                          </div>
                        ))}
                      </div>
                    ) : <div />}
                  </div>
                ) : null}

                {bottlesGroup ? (
                  <div id={bottlesGroup.id} className="menu-panel-block">
                    <h3 className="menu-panel-subhead">{bottlesGroup.title} <span className="menu-panel-count">{bottlesGroup.items.length}</span></h3>
                    <div className="menu-panel-cols">
                      {[bottleLeft, bottleRight].map((col, colIdx) => (
                        <div key={colIdx} className="menu-panel-col">
                          {col.map((d) => (
                            <div key={d.name} className="menu-panel-item">
                              <div className="menu-panel-item-title">{d.name}</div>
                              {d.note ? <p className="menu-panel-item-desc">({d.note})</p> : null}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {(wineGroup || sodaGroup) ? (
                  <div className="menu-panel-cols">
                    {wineGroup ? (
                      <div id={wineGroup.id} className="menu-panel-col">
                        <h3 className="menu-panel-subhead">{wineGroup.title} <span className="menu-panel-count">{wineGroup.items.length}</span></h3>
                        {wineGroup.items.map((d) => (
                          <div key={d.name} className="menu-panel-item">
                            <div className="menu-panel-item-title">{d.name}</div>
                          </div>
                        ))}
                      </div>
                    ) : <div />}
                    {sodaGroup ? (
                      <div id={sodaGroup.id} className="menu-panel-col">
                        <h3 className="menu-panel-subhead">{sodaGroup.title} <span className="menu-panel-count">{sodaGroup.items.length}</span></h3>
                        {sodaGroup.items.map((d) => (
                          <div key={d.name} className="menu-panel-item">
                            <div className="menu-panel-item-title">{d.name}</div>
                          </div>
                        ))}
                      </div>
                    ) : <div />}
                  </div>
                ) : null}
              </section>
            ) : null}

            {noResults ? (
              <div className="menu-empty">
                <div>Nothing matches &ldquo;{query}&rdquo;</div>
                <button type="button" className="btn" onClick={() => setQuery("")} style={{ background: "#1a1a1a", color: "#fff" }}>
                  Clear search
                </button>
              </div>
            ) : null}
          </main>
        </div>
      </div>

      <section className="cta-banner" style={{backgroundImage: "url('/assets/pizza-party-cut.jpg')"}}><div className="cta-banner-inner"><h2>Hungry yet?</h2><p>Call ahead or stop by. Pizza is made from scratch, so it is worth the short&nbsp;wait.</p><div className="cta-banner-actions"><a className="btn" href="tel:5074824255" style={{background: "#f4e22c", color: "#1c1c1c"}}>
                Call 507-482-4255
              </a><a className="btn" href="/hall-rental" style={{background: "transparent", color: "#ffffff", boxShadow: "inset 0 0 0 2px #ffffff"}}>
                Hall Rental Details
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a></div></div></section>
    </>
  );
}
