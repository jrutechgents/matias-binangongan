import { Outlet } from "react-router";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ChatWidget } from "../components/ChatWidget";
import { SkipLinksGroup, MainContent } from "../components/shared";

export function Root() {
  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "var(--font-sans)" }}>
      {/* Accessibility Skip Links */}
      <SkipLinksGroup />

      <Navigation />
      <MainContent className="flex-1">
        <Outlet />
      </MainContent>
      <Footer />
      <ChatWidget />
    </div>
  );
}
