import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { SearchPalette } from "./SearchPalette";

const TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/businesses": "Business Records",
  "/find-clients": "Find Clients",
  "/make-calls": "Make Calls",
  "/send-emails": "Send Emails",
  "/whatsapp": "WhatsApp",
  "/linkedin": "LinkedIn",
  "/potential-clients": "Potential Clients",
  "/negotiations": "Ongoing Negotiations",
  "/past-clients": "Past Clients",
  "/inactive-businesses": "Inactive Businesses",
  "/proposals": "Proposals",
  "/clients": "Active Clients",
  "/projects": "Projects",
  "/services": "Services & Maintenance",
  "/requests": "Client Requests",
  "/requirements": "Requirements",
  "/deliverables": "Deliverables",
  "/tasks": "Tasks",
  "/calendar": "Calendar",
  "/time": "Time",
  "/communications": "Email & Communications",
  "/finance": "Finance",
  "/invoices": "Invoices",
  "/payments": "Payments",
  "/expenses": "Expenses",
  "/analytics": "Analytics",
  "/automation": "Automation",
  "/ai": "AI Assistant",
  "/documents": "Documents",
  "/integrations": "Integrations",
  "/settings": "Settings",
  "/profile": "Profile & Portfolio",
};

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const title =
    TITLES[location.pathname] ??
    TITLES[
      Object.keys(TITLES)
        .filter((p) => p !== "/" && location.pathname.startsWith(p))
        .sort((a, b) => b.length - a.length)[0]
    ] ??
    "Sarvagya";

  return (
    <div className="flex min-h-screen" style={{ background: "var(--bg)" }}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          title={title}
          onOpenSearch={() => setSearchOpen(true)}
          onToggleMobileSidebar={() => setMobileOpen(true)}
        />
        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6">
          <Outlet />
        </main>
      </div>
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
