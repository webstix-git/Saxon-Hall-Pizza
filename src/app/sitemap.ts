import type { MetadataRoute } from "next";
import { absoluteUrl, getPage, PAGES, type PagePath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PAGES) as PagePath[])
    .filter((path) => !getPage(path).noindex)
    .map((path) => {
      const { priority, changeFrequency } = getPage(path);
      return { url: absoluteUrl(path), changeFrequency, priority };
    });
}
