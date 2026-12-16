import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MainContent from "@/components/MainContent";
import Lightbox from "@/components/Lightbox";

export const metadata: Metadata = {
  title: "Home | Saxon Hall Pizza & Pub",
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
      <MainContent />
      <Lightbox />
      <SiteFooter />
    </div>
  );
}
