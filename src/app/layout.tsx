import type { Metadata } from "next";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
import { getPage, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: getPage("/").description,
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      { url: "/favicon-96x96.png?v=2", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest?v=2",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KBTGJN5S"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
          }}
        />
        <script
          defer
          data-site="e71d8e7ea7d54759"
          data-endpoint="https://c--35090d08-71c8-4bb1-86cf-86e94c6a308a-prod.lovable.cloud/functions/v1/track-event"
          src="https://midwestfamilyportal.com/track.js"
        />
      </head>
      <body style={{ margin: 0 }}>
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
