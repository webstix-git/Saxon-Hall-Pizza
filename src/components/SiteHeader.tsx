"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/hall-rental", label: "Hall Rental" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  useEffect(() => {
    const sync = () => {
      const h = document.querySelector(".site-header");
      if (!h) return;
      let y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      let n: HTMLElement | null = h.parentElement;
      while (n && n !== document.documentElement) {
        if (n.scrollTop) y = Math.max(y, n.scrollTop);
        n = n.parentElement;
      }
      h.classList.toggle("is-scrolled", y > 48);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    document.addEventListener("scroll", sync, { passive: true, capture: true });
    const id = window.setInterval(sync, 250);
    return () => {
      window.removeEventListener("scroll", sync);
      document.removeEventListener("scroll", sync, true);
      window.clearInterval(id);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" aria-label="Saxon Hall Pizza, home" style={{ display: "flex", alignItems: "center" }}>
          <img className="logo-img" src="/assets/ea8621f50989a38c349a9c854bc7b0b8.png" alt="Saxon Hall Pizza and Pub logo" />
        </Link>
        <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: "6px 26px", alignItems: "center" }}>
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                className="nl"
                href={item.href}
                aria-current={active ? "page" : undefined}
                style={{
                  color: active ? "#f4e22c" : "#ffffff",
                  borderBottomColor: active ? "#f4e22c" : "transparent",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <a className="btn header-cta" href="tel:5074824255">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1c1c1c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
          </svg>
          &nbsp;507-482-4255
        </a>
      </div>
    </header>
  );
}
