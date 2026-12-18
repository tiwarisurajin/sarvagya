import {
  LayoutDashboard,
  Building2,
  Target,
  TrendingUp,
  Phone,
  Send,
  MessageSquare,
  Users,
  FolderKanban,
  RefreshCcw,
  Inbox,
  ClipboardList,
  PackageCheck,
  CheckSquare,
  Calendar,
  Clock,
  Mail,
  Wallet,
  Receipt,
  CreditCard,
  BarChart3,
  Zap,
  Sparkles,
  FileText,
  Plug,
  Settings,
  ChevronsLeft,
  type LucideIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";

interface Item {
  label: string;
  path: string;
  icon: LucideIcon;
}

interface Group {
  label: string;
  items: Item[];
}

const NAV: Group[] = [
  { label: "Core", items: [{ label: "Dashboard", path: "/", icon: LayoutDashboard }] },
  { label: "Get Clients", items: [
    { label: "Find Clients", path: "/find-clients", icon: Building2 },
    { label: "Make Calls", path: "/make-calls", icon: Phone },
    { label: "Send Emails", path: "/send-emails", icon: Mail },
    { label: "WhatsApp", path: "/whatsapp", icon: MessageSquare },
    { label: "LinkedIn", path: "/linkedin", icon: Send },
  ] },
  { label: "Business Records", items: [
    { label: "All Businesses", path: "/businesses", icon: Building2 },
    { label: "Potential Clients", path: "/potential-clients", icon: Target },
    { label: "Ongoing Negotiations", path: "/negotiations", icon: TrendingUp },
    { label: "Past Clients", path: "/past-clients", icon: Users },
    { label: "Inactive Businesses", path: "/inactive-businesses", icon: Clock },
  ] },
  { label: "Client Operations", items: [
    { label: "Active Clients", path: "/clients", icon: Users },
    { label: "Projects", path: "/projects", icon: FolderKanban },
    { label: "Services & Maintenance", path: "/services", icon: RefreshCcw },
    { label: "Client Requests", path: "/requests", icon: Inbox },
    { label: "Requirements", path: "/requirements", icon: ClipboardList },
    { label: "Deliverables", path: "/deliverables", icon: PackageCheck },
  ] },
  { label: "Work", items: [
    { label: "Tasks", path: "/tasks", icon: CheckSquare },
    { label: "Calendar", path: "/calendar", icon: Calendar },
    { label: "Time", path: "/time", icon: Clock },
  ] },
  { label: "Communication", items: [{ label: "Email & Communications", path: "/communications", icon: Mail }] },
  { label: "Money", items: [
    { label: "Finance", path: "/finance", icon: Wallet },
    { label: "Invoices", path: "/invoices", icon: Receipt },
    { label: "Payments", path: "/payments", icon: CreditCard },
    { label: "Expenses", path: "/expenses", icon: CreditCard },
  ] },
  { label: "Insights", items: [
    { label: "Analytics", path: "/analytics", icon: BarChart3 },
    { label: "Automation", path: "/automation", icon: Zap },
    { label: "AI Assistant", path: "/ai", icon: Sparkles },
  ] },
  { label: "System", items: [
    { label: "Documents", path: "/documents", icon: FileText },
    { label: "Integrations", path: "/integrations", icon: Plug },
    { label: "Settings", path: "/settings", icon: Settings },
  ] },
];

export function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onCloseMobile,
}: {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          collapsed ? "lg:w-[76px]" : "lg:w-[248px]",
          "w-[248px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        style={{ background: "var(--surface)", borderColor: "var(--line)" }}
      >
        <div
          className="flex h-16 shrink-0 items-center gap-2 border-b px-4"
          style={{ borderColor: "var(--line)" }}
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold text-white"
            style={{ background: "var(--primary)" }}
          >
            S
          </div>
          {!collapsed && (
            <span className="font-display text-[15px] font-semibold tracking-tight">Sarvagya</span>
          )}
          <button
            onClick={onToggle}
            className="ml-auto hidden h-7 w-7 items-center justify-center rounded-md transition hover:bg-[var(--line-soft)] lg:flex"
            aria-label="Collapse sidebar"
          >
            <ChevronsLeft
              size={16}
              style={{ color: "var(--ink-soft)" }}
              className={collapsed ? "rotate-180 transition-transform" : "transition-transform"}
            />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {NAV.map((group) => (
            <div key={group.label} className="mb-4">
              {!collapsed && (
                <div
                  className="mb-1.5 px-2 text-[11px] font-medium"
                  style={{ color: "var(--ink-faint)" }}
                >
                  {group.label}
                </div>
              )}
              <ul className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={onCloseMobile}
                      className={({ isActive }) =>
                        [
                          "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] font-medium transition-colors",
                          isActive ? "text-white" : "hover:bg-[var(--line-soft)]",
                        ].join(" ")
                      }
                      style={({ isActive }) => ({
                        background: isActive ? "var(--primary)" : "transparent",
                        color: isActive ? "#fff" : "var(--ink)",
                      })}
                      title={collapsed ? item.label : undefined}
                    >
                      <item.icon size={17} strokeWidth={2} className="shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
