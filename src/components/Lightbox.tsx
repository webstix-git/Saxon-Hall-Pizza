"use client";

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
