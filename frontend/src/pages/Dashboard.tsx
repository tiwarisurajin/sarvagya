import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useMode } from "../context/ModeContext";
import { isLoggedIn } from "../services/authMock";
import { StatGrid } from "../components/dashboard/StatGrid";
import { NeedsAttention } from "../components/dashboard/NeedsAttention";
import { TodayPanel } from "../components/dashboard/TodayPanel";
import { ActiveClientsTable } from "../components/dashboard/ActiveClientsTable";
import { PipelineBoard } from "../components/dashboard/PipelineBoard";
import { ActiveProjectsTable } from "../components/dashboard/ActiveProjectsTable";
import { RecurringServicesTable } from "../components/dashboard/RecurringServicesTable";
import { RevenueChart } from "../components/dashboard/RevenueChart";
import { UpcomingInvoices } from "../components/dashboard/UpcomingInvoices";
import { RecentActivity } from "../components/dashboard/RecentActivity";

export function Dashboard() {
  const { mode } = useMode();
  const focus = mode === "focus";

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
      {!isLoggedIn() && (
        <div
          className="flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--primary)", background: "var(--primary-soft)" }}
        >
          <div>
            <p className="text-[13.5px] font-semibold" style={{ color: "var(--primary-dark)" }}>
              You're viewing a live preview with sample data
            </p>
            <p className="mt-0.5 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
              Sign up to connect your own businesses, clients and invoices — takes about a minute.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link
              to="/login"
              className="flex h-9 items-center rounded-lg border px-4 text-[13px] font-medium"
              style={{ borderColor: "var(--line)", background: "var(--surface)" }}
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="flex h-9 items-center gap-1.5 rounded-lg px-4 text-[13px] font-medium text-white"
              style={{ background: "var(--primary)" }}
            >
              Sign up free <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      )}

      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Good morning, Suraj</h2>
        <p className="mt-0.5 text-[13px]" style={{ color: "var(--ink-soft)" }}>
          {focus
            ? "Focus mode — here's what actually needs you today."
            : "Here's what's happening across your business."}
        </p>
      </div>

      {!focus && <StatGrid />}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <NeedsAttention />
        </div>
        <TodayPanel />
      </div>

      {focus ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ActiveProjectsTable />
          <UpcomingInvoices />
        </div>
      ) : (
        <>
          <ActiveClientsTable />
          <PipelineBoard />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <ActiveProjectsTable />
            <RecurringServicesTable />
          </div>

          <RevenueChart />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <UpcomingInvoices />
            <RecentActivity />
          </div>
        </>
      )}
    </div>
  );
}
