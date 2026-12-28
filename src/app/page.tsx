import StructuredData from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MainContent from "@/components/MainContent";
import Lightbox from "@/components/Lightbox";

export const metadata = {
  ...pageMetadata("/"),
  verification: { google: "uQFUEle5MvUXXHXQrT36DJXQQsiMUOWSmg6IZcH5x8k" },
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <StructuredData path="/" />
      <SiteHeader />
      <MainContent />
      <Lightbox />
      <SiteFooter />
    </div>
  );
}
