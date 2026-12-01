import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MenuContent from "@/components/MenuContent";

export const metadata: Metadata = {
  title: "Saxon Hall Menu",
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
      <MenuContent />
      <SiteFooter />
    </div>
  );
}
