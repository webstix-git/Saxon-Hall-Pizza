"use client";

import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

let scriptPromise: Promise<void> | null = null;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("Failed to load Turnstile"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

export default function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    let cancelled = false;
    let widgetId: string | undefined;
    const clear = () => onToken("");

    loadTurnstile()
      .then(() => {
        const host = hostRef.current;
        if (cancelled || !host || !window.turnstile) return;
        widgetId = window.turnstile.render(host, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          size: host.clientWidth < 300 ? "compact" : "flexible",
          callback: onToken,
          "expired-callback": clear,
          "error-callback": clear,
          "timeout-callback": clear,
        });
      })
      .catch(clear);

    return () => {
      cancelled = true;
      if (widgetId !== undefined) window.turnstile?.remove(widgetId);
      onToken("");
    };
  }, [onToken]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={hostRef} style={{ width: "100%", minHeight: "65px" }} />;
}
