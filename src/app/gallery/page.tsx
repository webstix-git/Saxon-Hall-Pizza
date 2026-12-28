import StructuredData from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import GalleryContent from "@/components/GalleryContent";
import Lightbox from "@/components/Lightbox";

export const metadata = pageMetadata("/gallery");

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <StructuredData path="/gallery" />
      <SiteHeader />
      <GalleryContent />
      <Lightbox />
      <SiteFooter />
    </div>
  );
}
