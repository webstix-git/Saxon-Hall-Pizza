import StructuredData from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactContent from "@/components/ContactContent";

export const metadata = pageMetadata("/contact");

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <StructuredData path="/contact" />
      <SiteHeader />
      <ContactContent />
      <SiteFooter />
    </div>
  );
}
