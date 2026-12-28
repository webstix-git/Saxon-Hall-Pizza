import type { NextConfig } from "next";

const legacyRedirects: [source: string, destination: string][] = [
  ["/contact-us", "/contact"],
  ["/about-us", "/about"],
  ["/menu-1", "/menu"],
  ["/appetizers", "/menu#appetizers"],
  ["/apparel", "/"],
  ["/testimonials", "/"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
