import { useLocation } from "react-router-dom";
import { Construction } from "lucide-react";
import { Card } from "../components/ui/Card";

const DESCRIPTIONS: Record<string, string> = {
  "/businesses": "The master business registry — every company you've discovered, researched, or worked with, from first contact through the full relationship history.",
  "/proposals": "Scope, pricing, and terms for every proposal sent, with view and response tracking.",
  "/clients": "Your operational delivery environment — active projects, services, health, and outstanding balances per client.",
  "/projects": "List, board, and timeline views of every project, with its own financial model: contract value, invoiced, paid, outstanding, expenses, profit.",
  "/services": "Recurring retainers and maintenance work, with MRR, renewals, and recurring tasks.",
  "/requests": "Client requests that haven't yet become a task or project — triaged by priority and status.",
  "/requirements": "Requirements collected per project, with ownership, due dates, and approval state.",
  "/deliverables": "Everything you ship, tracked from planned through delivered with review state and files.",
  "/tasks": "My Tasks, Today, Upcoming, Overdue, and Completed views across every client and project.",
  "/calendar": "Meetings, follow-ups, deadlines, and renewals in month, week, day, or agenda view.",
  "/time": "Timers, manual entries, billable vs. non-billable breakdowns, and utilization by client and project.",
  "/communications": "The complete chronological communication history across every business and client.",
  "/finance": "The financial command center — revenue, expenses, profit, and margin across the whole business.",
  "/invoices": "Every invoice, its status, and its due date, linked back to the client and project.",
  "/payments": "Payments received, matched against invoices and outstanding balances.",
  "/expenses": "Project and business expenses, feeding directly into profitability.",
  "/analytics": "Deeper reporting across pipeline conversion, delivery velocity, and client profitability.",
  "/automation": "Rules and sequences that keep outreach, follow-ups, and recurring billing running without you.",
  "/ai": "Your AI assistant for research, drafting outreach, and summarizing client activity.",
  "/documents": "Contracts, proposals, invoices, requirements, and deliverables — one document library.",
  "/integrations": "Connections to Gmail, WhatsApp, Calendar, Drive, Figma, GitHub, Stripe, and more.",
  "/settings": "Your account, billing, team, and workspace preferences.",
};

export function ModulePlaceholder({ title }: { title: string }) {
  const location = useLocation();
  const description = DESCRIPTIONS[location.pathname] ?? "This module is coming up next.";

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center py-16 text-center">
      <div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
        style={{ background: "var(--primary-soft)", color: "var(--primary-dark)" }}
      >
        <Construction size={22} />
      </div>
      <h2 className="font-display text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
        {description}
      </p>
      <Card className="mt-6 w-full text-left">
        <p className="text-[13px]" style={{ color: "var(--ink-soft)" }}>
          This module is next in line to build out — the app shell, navigation, and Dashboard are in place first so
          every module has somewhere consistent to live.
        </p>
      </Card>
    </div>
  );
}
