import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { metrics } from "../../data/mock";
import { formatCurrency } from "../../lib/format";

const ITEMS = [
  { key: "revenue", label: "Revenue", isMoney: true },
  { key: "mrr", label: "MRR", isMoney: true },
  { key: "outstanding", label: "Outstanding", isMoney: true },
  { key: "activeClients", label: "Active Clients", isMoney: false },
  { key: "activeProjects", label: "Active Projects", isMoney: false },
  { key: "openOpportunities", label: "Open Opportunities", isMoney: false },
] as const;

export function StatGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {ITEMS.map((item) => {
        const m = metrics[item.key];
        const positive = m.delta >= 0;
        const isBadForOutstanding = item.key === "outstanding" ? m.delta > 0 : !positive;
        return (
          <Link
            key={item.key}
            to={m.href}
            className="rounded-xl border p-3.5 transition hover:shadow-md sm:p-4"
            style={{ background: "var(--surface)", borderColor: "var(--line)", boxShadow: "var(--shadow-sm)" }}
          >
            <div className="text-[11.5px] font-medium" style={{ color: "var(--ink-soft)" }}>
              {item.label}
            </div>
            <div className="mt-1.5 font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {item.isMoney ? formatCurrency(m.value) : m.value}
            </div>
            <div
              className="mt-1 flex items-center gap-0.5 text-[11.5px] font-medium"
              style={{ color: isBadForOutstanding ? "var(--danger)" : "var(--success)" }}
            >
              {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
              {Math.abs(m.delta)}
              {item.key === "activeClients" || item.key === "activeProjects" || item.key === "openOpportunities"
                ? " this month"
                : "%"}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
