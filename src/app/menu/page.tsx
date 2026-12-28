import StructuredData from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MenuContent from "@/components/MenuContent";

export const metadata = pageMetadata("/menu");

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <StructuredData path="/menu" />
      <SiteHeader />
      <MenuContent />
      <SiteFooter />
    </div>
  );
}
