import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import GalleryContent from "@/components/GalleryContent";
import Lightbox from "@/components/Lightbox";

export const metadata: Metadata = {
  title: "Gallery | Saxon Hall Pizza & Pub",
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
      <GalleryContent />
      <Lightbox />
      <SiteFooter />
    </div>
  );
}
