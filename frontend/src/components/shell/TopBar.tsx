import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Search, Bell, Sun, Moon, Focus as FocusIcon, ChevronDown } from "lucide-react";
import { QuickCreateMenu } from "./QuickCreateMenu";
import { useMode } from "../../context/ModeContext";
import { isLoggedIn, logout } from "../../services/authMock";
import type { Mode } from "../../types";

const MODE_META: Record<Mode, { label: string; icon: typeof Sun }> = {
  day: { label: "Day", icon: Sun },
  night: { label: "Night", icon: Moon },
  focus: { label: "Focus", icon: FocusIcon },
};

export function TopBar({
  title,
  onOpenSearch,
  onToggleMobileSidebar,
}: {
  title: string;
  onOpenSearch: () => void;
  onToggleMobileSidebar: () => void;
}) {
  const { mode, setMode } = useMode();
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [modeOpen, setModeOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (modeRef.current && !modeRef.current.contains(e.target as Node)) setModeOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const ModeIcon = MODE_META[mode].icon;

  return (
    <header
      className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b px-4 sm:px-6"
      style={{ background: "var(--surface)", borderColor: "var(--line)" }}
    >
      <button
        onClick={onToggleMobileSidebar}
        className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-[var(--line-soft)] lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>

      <h1 className="font-display text-[15px] font-semibold tracking-tight sm:text-[17px]">{title}</h1>

      <button
        onClick={onOpenSearch}
        className="ml-2 hidden max-w-xs flex-1 items-center gap-2 rounded-lg border px-3 py-1.5 text-[13px] transition hover:border-[var(--primary)] sm:flex"
        style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}
      >
        <Search size={14} />
        <span className="flex-1 text-left">Search…</span>
        <kbd
          className="rounded border px-1.5 py-0.5 text-[10px]"
          style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}
        >
          ⌘K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={onOpenSearch}
          className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--line-soft)] sm:hidden"
          aria-label="Search"
        >
          <Search size={17} />
        </button>

        {loggedIn && <QuickCreateMenu />}

        <div className="relative" ref={modeRef}>
          <button
            onClick={() => setModeOpen((v) => !v)}
            className="flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-[13px] font-medium transition hover:bg-[var(--line-soft)]"
            style={{ borderColor: "var(--line)" }}
          >
            <ModeIcon size={15} />
            <span className="hidden md:inline">{MODE_META[mode].label}</span>
            <ChevronDown size={13} style={{ color: "var(--ink-faint)" }} />
          </button>
          {modeOpen && (
            <div
              className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-xl border py-1 shadow-lg"
              style={{ background: "var(--surface)", borderColor: "var(--line)" }}
            >
              {(Object.keys(MODE_META) as Mode[]).map((m) => {
                const Icon = MODE_META[m].icon;
                return (
                  <button
                    key={m}
                    onClick={() => {
                      setMode(m);
                      setModeOpen(false);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] transition hover:bg-[var(--line-soft)]"
                    style={{ color: mode === m ? "var(--primary)" : "var(--ink)" }}
                  >
                    <Icon size={14} />
                    {MODE_META[m].label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loggedIn && (
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--line-soft)]"
            aria-label="Notifications"
          >
            <Bell size={17} />
            <span
              className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full"
              style={{ background: "var(--danger)" }}
            />
          </button>
          {notifOpen && (
            <div
              className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-xl border shadow-lg"
              style={{ background: "var(--surface)", borderColor: "var(--line)" }}
            >
              <div className="border-b px-3.5 py-2.5 text-[13px] font-medium" style={{ borderColor: "var(--line)" }}>
                Notifications
              </div>
              <div className="max-h-72 overflow-y-auto">
                {[
                  { t: "Invoice #INV-1042 is overdue", m: "Meridian Health · 2h ago" },
                  { t: "Proposal viewed", m: "Solace Wellness · 5h ago" },
                  { t: "New client request", m: "Northwind Retail · 1d ago" },
                ].map((n, i) => (
                  <div
                    key={i}
                    className="border-b px-3.5 py-2.5 last:border-0"
                    style={{ borderColor: "var(--line-soft)" }}
                  >
                    <div className="text-[13px] font-medium">{n.t}</div>
                    <div className="text-xs" style={{ color: "var(--ink-soft)" }}>
                      {n.m}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        )}

        {loggedIn ? (
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold text-white"
            style={{ background: "var(--primary-dark)" }}
          >
            ST
          </button>
          {profileOpen && (
            <div
              className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border py-1 shadow-lg"
              style={{ background: "var(--surface)", borderColor: "var(--line)" }}
            >
              <div className="border-b px-3.5 py-2.5" style={{ borderColor: "var(--line)" }}>
                <div className="text-[13px] font-medium">Suraj Tiwari</div>
                <div className="text-xs" style={{ color: "var(--ink-soft)" }}>
                  Freelancer
                </div>
              </div>
              {[
                { label: "Profile", go: () => navigate("/profile") },
                { label: "Billing", go: () => navigate("/finance") },
                { label: "Settings", go: () => navigate("/settings") },
                { label: "Sign out", go: () => { logout(); navigate("/login"); } },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => { setProfileOpen(false); a.go(); }}
                  className="block w-full px-3.5 py-2 text-left text-[13px] transition hover:bg-[var(--line-soft)]"
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}
        </div>
        ) : (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/login")}
            className="flex h-9 items-center rounded-lg border px-3 text-[13px] font-medium transition hover:bg-[var(--line-soft)]"
            style={{ borderColor: "var(--line)" }}
          >
            Log in
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="flex h-9 items-center rounded-lg px-3 text-[13px] font-medium text-white transition hover:opacity-90"
            style={{ background: "var(--primary)" }}
          >
            Sign up
          </button>
        </div>
        )}
      </div>
    </header>
  );
}
