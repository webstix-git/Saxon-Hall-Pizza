#!/usr/bin/env python3
"""Convert Saxon Hall Pizza .dc.html pages into Next.js App Router pages."""
from __future__ import annotations

import html as html_lib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "html-source"
APP = ROOT / "src" / "app"
COMP = ROOT / "src" / "components"
COMP.mkdir(parents=True, exist_ok=True)
APP.mkdir(parents=True, exist_ok=True)

ROUTE_MAP = {
    "Main.dc.html": "/",
    "About.dc.html": "/about",
    "Menu.dc.html": "/menu",
    "Events.dc.html": "/events",
    "HallRental.dc.html": "/hall-rental",
    "Gallery.dc.html": "/gallery",
    "Contact.dc.html": "/contact",
    "PrivacyPolicy.dc.html": "/privacy-policy",
    "AIPolicy.dc.html": "/ai-policy",
    "AIReadiness.dc.html": "/ai-readiness",
    "SiteMap.dc.html": "/site-map",
    "ThankYou.dc.html": "/thank-you",
    "404.dc.html": None,
}

SVG_ATTR = {
    "stroke-width": "strokeWidth",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "fill-rule": "fillRule",
    "clip-rule": "clipRule",
    "clip-path": "clipPath",
    "font-size": "fontSize",
    "font-family": "fontFamily",
    "font-weight": "fontWeight",
    "stop-color": "stopColor",
    "stop-opacity": "stopOpacity",
    "stroke-dasharray": "strokeDasharray",
    "stroke-dashoffset": "strokeDashoffset",
    "stroke-miterlimit": "strokeMiterlimit",
    "stroke-opacity": "strokeOpacity",
    "fill-opacity": "fillOpacity",
    "xlink:href": "xlinkHref",
    "xml:space": "xmlSpace",
    "xmlns:xlink": "xmlnsXlink",
}

BOOL_ATTRS = {
    "hidden",
    "allowFullScreen",
    "allowfullscreen",
    "checked",
    "disabled",
    "readOnly",
    "required",
    "multiple",
    "autoPlay",
    "controls",
    "loop",
    "muted",
    "default",
    "open",
    "novalidate",
    "noValidate",
}

VOID = {
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
}


def rewrite_href(href: str) -> str:
    if not href:
        return href
    if href.startswith("./assets/"):
        return "/assets/" + href[len("./assets/") :]
    if href.startswith("assets/"):
        return "/" + href
    base, _, frag = href.partition("#")
    frag_s = f"#{frag}" if frag else ""
    if base in ROUTE_MAP and ROUTE_MAP[base] is not None:
        return ROUTE_MAP[base] + frag_s
    return href


def style_to_object(style: str) -> str:
    style = html_lib.unescape(style.strip())
    if not style:
        return "{}"
    parts: list[str] = []
    buf = ""
    depth = 0
    for ch in style:
        if ch == "(":
            depth += 1
            buf += ch
        elif ch == ")":
            depth = max(0, depth - 1)
            buf += ch
        elif ch == ";" and depth == 0:
            parts.append(buf)
            buf = ""
        else:
            buf += ch
    if buf.strip():
        parts.append(buf)
    props: list[str] = []
    for part in parts:
        part = part.strip()
        if not part or ":" not in part:
            continue
        key, val = part.split(":", 1)
        key = key.strip()
        val = val.strip()
        if key.startswith("--"):
            props.append(f'"{key}": {json.dumps(val)}')
            continue
        chunks = [c for c in key.split("-") if c]
        if key.startswith("-"):
            js_key = chunks[0].capitalize() + "".join(c.capitalize() for c in chunks[1:])
        else:
            js_key = chunks[0] + "".join(c.capitalize() for c in chunks[1:])
        if "./assets/" in val:
            val = val.replace("./assets/", "/assets/")
        props.append(f"{js_key}: {json.dumps(val)}")
    return "{" + ", ".join(props) + "}"


def convert_attrs(attrs_str: str) -> str:
    out: list[str] = []
    for m in re.finditer(r'([^\s=]+)(?:\s*=\s*(".*?"|\'.*?\'|[^\s>]+))?', attrs_str):
        name = m.group(1)
        raw = m.group(2)
        lname = name.lower()
        if lname == "class":
            name = "className"
        elif lname == "for":
            name = "htmlFor"
        elif lname == "autocomplete":
            name = "autoComplete"
        elif lname == "tabindex":
            name = "tabIndex"
        elif lname == "readonly":
            name = "readOnly"
        elif lname == "maxlength":
            name = "maxLength"
        elif lname == "minlength":
            name = "minLength"
        elif lname == "colspan":
            name = "colSpan"
        elif lname == "rowspan":
            name = "rowSpan"
        elif lname == "cellpadding":
            name = "cellPadding"
        elif lname == "cellspacing":
            name = "cellSpacing"
        elif lname == "usemap":
            name = "useMap"
        elif lname == "frameborder":
            name = "frameBorder"
        elif lname == "allowfullscreen":
            name = "allowFullScreen"
        elif lname == "novalidate":
            name = "noValidate"
        elif lname == "charset":
            name = "charSet"
        elif lname == "referrerpolicy":
            name = "referrerPolicy"
        elif lname == "crossorigin":
            name = "crossOrigin"
        elif lname == "fetchpriority":
            name = "fetchPriority"
        elif lname == "playsinline":
            name = "playsInline"
        elif lname == "datetime":
            name = "dateTime"
        elif lname in SVG_ATTR:
            name = SVG_ATTR[lname]

        if raw is None:
            out.append(name)
            continue
        val = raw[1:-1] if raw[0] in "\"'" else raw
        val = html_lib.unescape(val)
        if lname == "style":
            out.append(f"style={{{style_to_object(val)}}}")
            continue
        if lname in ("href", "action"):
            val = rewrite_href(val)
        if lname == "src" and val.startswith("./assets/"):
            val = "/assets/" + val[len("./assets/") :]
        if lname == "src" and val.startswith("assets/"):
            val = "/" + val
        if "./assets/" in val:
            val = val.replace("./assets/", "/assets/")
        elif val.startswith("assets/"):
            val = "/" + val
        # Numeric DOM attributes must be numbers in React
        if name in {"rows", "cols", "size", "span", "colSpan", "rowSpan", "tabIndex", "maxLength", "minLength", "cellPadding", "cellSpacing"} and re.fullmatch(r"-?\d+", val or ""):
            out.append(f"{name}={{{val}}}")
            continue
        out.append(f"{name}={json.dumps(val)}")
    # Deduplicate attrs (keep last) — required by React
    seen: dict[str, str] = {}
    order: list[str] = []
    for item in out:
        key = item.split("=", 1)[0]
        if key not in seen:
            order.append(key)
        seen[key] = item
    return " ".join(seen[k] for k in order)


def html_fragment_to_jsx(fragment: str) -> str:
    fragment = re.sub(r"<script[\s\S]*?</script>", "", fragment, flags=re.I)

    def repl_comment(m: re.Match[str]) -> str:
        return "{/* " + m.group(1).replace("*/", "* /") + " */}"

    fragment = re.sub(r"<!--([\s\S]*?)-->", repl_comment, fragment)

    def repl_tag(m: re.Match[str]) -> str:
        slash = m.group(1) or ""
        tag = m.group(2)
        attrs = m.group(3) or ""
        selfclose = m.group(4) or ""
        ltag = tag.lower()
        if slash == "/":
            return f"</{tag}>"
        attr_jsx = convert_attrs(attrs)
        if ltag in VOID or selfclose:
            space = " " if attr_jsx else ""
            return f"<{tag}{space}{attr_jsx} />"
        space = " " if attr_jsx else ""
        return f"<{tag}{space}{attr_jsx}>"

    fragment = re.sub(
        r"<(/)?([A-Za-z][\w:-]*)((?:\s+[^>]*?)?)\s*(/)?>",
        repl_tag,
        fragment,
    )
    fragment = fragment.replace("&nbsp;", "\u00a0")
    fragment = fragment.replace("&amp;", "&")
    fragment = fragment.replace("&lt;", "<")
    fragment = fragment.replace("&gt;", ">")
    fragment = fragment.replace("&quot;", '"')
    return fragment


def extract_style(path: Path) -> str:
    m = re.search(r"<style>(.*?)</style>", path.read_text(), re.S)
    return m.group(1) if m else ""


def build_globals_css() -> None:
    main_css = extract_style(SRC / "Main.dc.html")
    extra: list[str] = []
    for name in ["Gallery.dc.html", "Menu.dc.html", "Contact.dc.html", "HallRental.dc.html"]:
        css = extract_style(SRC / name)
        if name == "Menu.dc.html":
            patterns = [
                r"\.drinks-alt\{[^}]+\}",
                r"\.drinks-alt--flip\{[^}]+\}",
                r"\.drinks-sticky-img\{[^}]+\}",
                r"\.drinks-sticky-img img\{[^}]+\}",
                r"@media \(max-width:900px\)\{\.drinks-alt,[^}]+\}",
            ]
        elif name == "Contact.dc.html":
            patterns = [
                r"#contact-form \.field-invalid\{[^}]+\}",
                r"\.contact-detail-link\{[^}]+\}",
                r"\.contact-detail-link:hover\{[^}]+\}",
            ]
        elif name == "Gallery.dc.html":
            patterns = [
                r"\.gallery-sticky\{[^}]+\}",
                r"\.gallery-sticky-inner\{[^}]+\}",
                r"\.gallery-cat\{[^}]+\}",
                r"\.gallery-cat:hover\{[^}]+\}",
                r"\.gallery-cat\.is-active\{[^}]+\}",
                r"\.gallery-grid\{[^}]+\}",
                r"\.gallery-item\{[^}]+\}",
                r"\.gallery-item:focus-visible\{[^}]+\}",
                r"@media \(max-width:900px\)\{\.gallery-grid[^}]+\}",
                r"@media \(max-width:640px\)\{\.gallery-grid[^}]+\}",
            ]
        else:
            patterns = [r"@media \(max-width:900px\)\{#booking[^}]+\}\}"]
        for pat in patterns:
            for block in re.findall(pat, css):
                joined = main_css + "".join(extra)
                if block not in joined:
                    extra.append(block)
    globals_css = (
        "@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800"
        "&family=Figtree:wght@400;500;600;700;800&display=swap');\n\n"
        + main_css
        + "\n"
        + "".join(extra)
        + "\n"
    )
    (APP / "globals.css").write_text(globals_css)
    print("globals.css", len(globals_css))


def write_header_footer() -> None:
    main_html = (SRC / "Main.dc.html").read_text()
    body_m = re.search(
        r'<div style="width:100%;min-width:0;background:#faf6ea">(.*?)</x-dc>',
        main_html,
        re.S,
    )
    assert body_m
    inner = body_m.group(1)
    fm = re.search(r"(<footer\b.*?</footer>)", inner, re.S)
    assert fm
    footer_jsx = html_fragment_to_jsx(fm.group(1))

    header_comp = '''"use client";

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
'''
    (COMP / "SiteHeader.tsx").write_text(header_comp)
    footer_comp = (
        "export default function SiteFooter() {\n  return (\n    <>\n"
        + footer_jsx
        + "\n    </>\n  );\n}\n"
    )
    (COMP / "SiteFooter.tsx").write_text(footer_comp)
    print("header/footer ok")


def write_lightbox() -> None:
    (COMP / "Lightbox.tsx").write_text(
        '''"use client";

import { useEffect } from "react";

export default function Lightbox() {
  useEffect(() => {
    const overlay = document.getElementById("lightbox");
    if (!overlay || (overlay as HTMLElement & { __bound?: boolean }).__bound) return;
    (overlay as HTMLElement & { __bound?: boolean }).__bound = true;
    const imgEl = overlay.querySelector("#lb-img") as HTMLImageElement | null;
    const btnPrev = overlay.querySelector("#lb-prev");
    const btnNext = overlay.querySelector("#lb-next");
    const btnClose = overlay.querySelector("#lb-close");
    let items: Element[] = [];
    let idx = 0;

    const visibleItems = () =>
      Array.from(document.querySelectorAll("[data-gallery-item]")).filter((el) => {
        const src =
          el.getAttribute("data-full") ||
          (el.querySelector("img") && el.querySelector("img")!.getAttribute("src"));
        if (!src) return false;
        return (el as HTMLElement).offsetParent !== null || el.getClientRects().length > 0;
      });

    const collect = () => {
      items = visibleItems();
      if (!items.length) items = Array.from(document.querySelectorAll("[data-gallery-item]"));
    };

    const openAt = (i: number) => {
      collect();
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      const node = items[idx] as HTMLElement;
      const src =
        node.getAttribute("data-full") ||
        (node.querySelector("img") && node.querySelector("img")!.getAttribute("src")) ||
        "";
      const alt =
        node.getAttribute("data-alt") ||
        (node.querySelector("img") && node.querySelector("img")!.getAttribute("alt")) ||
        "";
      if (imgEl) {
        imgEl.src = src;
        imgEl.alt = alt;
      }
      overlay.hidden = false;
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.documentElement.style.overflow = "hidden";
    };

    const close = () => {
      overlay.classList.remove("is-open");
      overlay.hidden = true;
      overlay.setAttribute("aria-hidden", "true");
      document.documentElement.style.overflow = "";
      if (imgEl) imgEl.src = "";
    };

    const onClick = (e: Event) => {
      const t = (e.target as Element | null)?.closest?.("[data-gallery-item]");
      if (!t) return;
      e.preventDefault();
      collect();
      openAt(items.indexOf(t));
    };
    document.addEventListener("click", onClick, true);
    btnPrev?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openAt(idx - 1);
    });
    btnNext?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openAt(idx + 1);
    });
    btnClose?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      close();
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    const onKey = (e: KeyboardEvent) => {
      if (!overlay.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") openAt(idx - 1);
      if (e.key === "ArrowRight") openAt(idx + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div id="lightbox" className="lb-overlay" hidden aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className="lb-stage">
        <button type="button" className="lb-nav" id="lb-prev" aria-label="Previous image">
          &#8249;
        </button>
        <div className="lb-frame-wrap">
          <button type="button" className="lb-close" id="lb-close" aria-label="Close">
            &times;
          </button>
          <div className="lb-frame">
            <img id="lb-img" src="" alt="" />
          </div>
        </div>
        <button type="button" className="lb-nav" id="lb-next" aria-label="Next image">
          &#8250;
        </button>
      </div>
    </div>
  );
}
'''
    )
    print("lightbox ok")


def write_contact_effects() -> None:
    """Effects for contact form are bound inside ContactContent via useEffect - handled in page postprocess."""
    pass


def extract_page_inner(html_name: str) -> tuple[str, str]:
    text = (SRC / html_name).read_text()
    title_m = re.search(r"<title>([^<]+)</title>", text)
    title = title_m.group(1) if title_m else "Saxon Hall Pizza"
    body_m = re.search(
        r'<div style="width:100%;min-width:0;background:#faf6ea">(.*?)</x-dc>',
        text,
        re.S,
    )
    if not body_m:
        raise RuntimeError(f"No body in {html_name}")
    inner = body_m.group(1)
    inner = re.sub(r"<helmet>[\s\S]*?</helmet>", "", inner)
    inner = re.sub(r'<header class="site-header">[\s\S]*?</header>', "", inner, count=1)
    inner = re.sub(r"<footer\b[\s\S]*?</footer>", "", inner, count=1)
    inner = re.sub(
        r'<div id="lightbox"[\s\S]*?</div>\s*</div>\s*</div>',
        "",
        inner,
        count=1,
    )
    return title, inner.strip()


def write_pages() -> None:
    client_pages = {"Main.dc.html", "Gallery.dc.html", "Contact.dc.html", "Menu.dc.html"}

    for html_name, route in ROUTE_MAP.items():
        if html_name == "404.dc.html":
            continue
        title, inner = extract_page_inner(html_name)
        jsx = html_fragment_to_jsx(inner)
        safe = re.sub(r"[^A-Za-z0-9]", "", html_name.replace(".dc.html", "")) + "Content"

        if route == "/":
            page_dir = APP
        else:
            page_dir = APP / route.strip("/")
            page_dir.mkdir(parents=True, exist_ok=True)

        has_lb = html_name in ("Main.dc.html", "Gallery.dc.html")
        is_contact = html_name == "Contact.dc.html"
        is_gallery = html_name == "Gallery.dc.html"

        if html_name in client_pages:
            # Add useEffects for contact / gallery filter in the content component
            effects = ""
            if is_contact:
                effects = '''
  useEffect(() => {
    const form = document.getElementById("contact-form") as HTMLFormElement | null;
    if (!form || (form as HTMLFormElement & { __bound?: boolean }).__bound) return;
    (form as HTMLFormElement & { __bound?: boolean }).__bound = true;
    const markField = (el: HTMLElement | null, invalid: boolean) => {
      if (!el) return;
      if (invalid) {
        el.classList.add("field-invalid");
        el.setAttribute("aria-invalid", "true");
      } else {
        el.classList.remove("field-invalid");
        el.removeAttribute("aria-invalid");
      }
    };
    const handleSubmit = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      const nameEl = document.getElementById("ct-name") as HTMLInputElement | null;
      const phoneEl = document.getElementById("ct-phone") as HTMLInputElement | null;
      const emailEl = document.getElementById("ct-email") as HTMLInputElement | null;
      const reasonEl = document.getElementById("ct-reason") as HTMLSelectElement | null;
      const err = document.getElementById("contact-form-error");
      const name = nameEl ? nameEl.value.trim() : "";
      const phone = phoneEl ? phoneEl.value.trim() : "";
      const email = emailEl ? emailEl.value.trim() : "";
      const reason = reasonEl ? reasonEl.value.trim() : "";
      markField(nameEl, !name);
      markField(phoneEl, !phone);
      markField(emailEl, !email);
      markField(reasonEl, !reason);
      const ok = !!(name && phone && email && reason);
      if (!ok) {
        if (err) {
          err.hidden = false;
          (err as HTMLElement).style.display = "block";
        }
        return;
      }
      if (err) {
        err.hidden = true;
        (err as HTMLElement).style.display = "none";
      }
      window.location.href = "/thank-you";
    };
    const clearInvalid = (e: Event) => {
      const el = e.target as HTMLInputElement | HTMLSelectElement | null;
      if (!el) return;
      if ((el.value || "").trim()) markField(el, false);
    };
    form.addEventListener("submit", handleSubmit, true);
    form.addEventListener("input", clearInvalid, true);
    form.addEventListener("change", clearInvalid, true);
    const btn = form.querySelector('button[type="submit"]');
    btn?.addEventListener("click", handleSubmit, true);
    return () => {
      form.removeEventListener("submit", handleSubmit, true);
      form.removeEventListener("input", clearInvalid, true);
      form.removeEventListener("change", clearInvalid, true);
      btn?.removeEventListener("click", handleSubmit, true);
    };
  }, []);
'''
            if is_gallery:
                effects += '''
  useEffect(() => {
    const bar = document.querySelector(".gallery-sticky") as HTMLElement | null;
    const grid = document.querySelector("#gallery-grid");
    if (!bar || !grid || (bar as HTMLElement & { __bound?: boolean }).__bound) return;
    (bar as HTMLElement & { __bound?: boolean }).__bound = true;
    const onClick = (e: Event) => {
      const btn = (e.target as Element | null)?.closest?.("[data-filter]") as HTMLElement | null;
      if (!btn) return;
      const filter = btn.getAttribute("data-filter");
      bar.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      grid.querySelectorAll("[data-cat]").forEach((item) => {
        const cat = item.getAttribute("data-cat") || "food";
        (item as HTMLElement).style.display = filter === "all" || cat === filter ? "" : "none";
      });
    };
    bar.addEventListener("click", onClick);
    return () => bar.removeEventListener("click", onClick);
  }, []);
'''

            content = (
                '"use client";\n\nimport { useEffect } from "react";\n\n'
                f"export default function {safe}() {{\n"
                f"{effects}"
                "  return (\n    <>\n"
                f"{jsx}\n"
                "    </>\n  );\n}\n"
            )
            (COMP / f"{safe}.tsx").write_text(content)

            imports = [
                'import type { Metadata } from "next";',
                'import SiteHeader from "@/components/SiteHeader";',
                'import SiteFooter from "@/components/SiteFooter";',
                f'import {safe} from "@/components/{safe}";',
            ]
            if has_lb:
                imports.append('import Lightbox from "@/components/Lightbox";')
            page = "\n".join(imports) + "\n\n"
            page += f"export const metadata: Metadata = {{\n  title: {json.dumps(title)},\n}};\n\n"
            page += "export default function Page() {\n  return (\n"
            page += '    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>\n'
            page += "      <SiteHeader />\n"
            page += f"      <{safe} />\n"
            if has_lb:
                page += "      <Lightbox />\n"
            page += "      <SiteFooter />\n"
            page += "    </div>\n  );\n}\n"
            (page_dir / "page.tsx").write_text(page)
        else:
            page = (
                'import type { Metadata } from "next";\n'
                'import SiteHeader from "@/components/SiteHeader";\n'
                'import SiteFooter from "@/components/SiteFooter";\n\n'
                f"export const metadata: Metadata = {{\n  title: {json.dumps(title)},\n}};\n\n"
                "export default function Page() {\n  return (\n"
                '    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>\n'
                "      <SiteHeader />\n"
                f"{jsx}\n"
                "      <SiteFooter />\n"
                "    </div>\n  );\n}\n"
            )
            (page_dir / "page.tsx").write_text(page)
        print("page", route, "ok")

    # not-found
    title, inner = extract_page_inner("404.dc.html")
    jsx = html_fragment_to_jsx(inner)
    not_found = (
        'import SiteHeader from "@/components/SiteHeader";\n'
        'import SiteFooter from "@/components/SiteFooter";\n\n'
        "export default function NotFound() {\n  return (\n"
        '    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>\n'
        "      <SiteHeader />\n"
        f"{jsx}\n"
        "      <SiteFooter />\n"
        "    </div>\n  );\n}\n"
    )
    (APP / "not-found.tsx").write_text(not_found)
    print("not-found ok")


def write_layout() -> None:
    layout = '''import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saxon Hall Pizza",
  description: "Made from scratch pizza, cold drinks, and private events in Brownsville, MN.",
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
'''
    (APP / "layout.tsx").write_text(layout)
    # remove default page.module.css usage
    pmod = APP / "page.module.css"
    if pmod.exists():
        pmod.unlink()
    print("layout ok")


def main() -> None:
    build_globals_css()
    write_header_footer()
    write_lightbox()
    write_pages()
    write_layout()
    print("CONVERSION COMPLETE")


if __name__ == "__main__":
    main()
