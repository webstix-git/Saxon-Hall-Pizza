import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact | Saxon Hall Pizza & Pub",
};

export default function Page() {
  return (
    <div style={{ width: "100%", minWidth: 0, background: "#faf6ea" }}>
      <SiteHeader />
      <ContactContent />
      <SiteFooter />
    </div>
  );
}
