"use client";

import SiteImage from "@/components/SiteImage";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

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
  const [open, setOpen] = useState(false);
  const panelId = useId();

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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className={`site-header${open ? " nav-open" : ""}`}>
      <div className="header-inner">
        <Link href="/" aria-label="Saxon Hall Pizza & Pub, home" className="header-logo">
          <SiteImage className="logo-img" priority sizes="(max-width: 640px) 100px, 190px" src="/assets/saxon-hall-logo.webp" alt="Saxon Hall Pizza & Pub logo" />
        </Link>

        <nav className="header-nav-desktop" aria-label="Main">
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

        <a className="btn header-cta header-cta-desktop" href="tel:5074824255">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1c1c1c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
          </svg>
          &nbsp;507-482-4255
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        className={`nav-backdrop${open ? " is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside
        id={panelId}
        className={`nav-drawer${open ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="nav-drawer-head">
          <div className="nav-drawer-title">Menu</div>
          <button type="button" className="nav-drawer-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav className="nav-drawer-links" aria-label="Mobile main">
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                className={`nav-drawer-link${active ? " is-active" : ""}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <a className="btn header-cta nav-drawer-cta" href="tel:5074824255" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1c1c1c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
          </svg>
          &nbsp;507-482-4255
        </a>
      </aside>
    </header>
  );
}
