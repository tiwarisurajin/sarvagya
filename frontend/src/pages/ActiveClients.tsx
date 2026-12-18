import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Users2 } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge, healthTone } from "../components/ui/Badge";
import { activeClients } from "../data/mock";
import { formatCurrency } from "../lib/format";
import type { ClientHealth } from "../types";

const HEALTHS: (ClientHealth | "All")[] = ["All", "Healthy", "Needs Attention", "At Risk"];

export function ActiveClients() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [health, setHealth] = useState<(ClientHealth | "All")>("All");

  const filtered = useMemo(
    () =>
      activeClients.filter((c) => {
        const matchesHealth = health === "All" || c.health === health;
        const matchesQuery = !query.trim() || c.name.toLowerCase().includes(query.toLowerCase());
        return matchesHealth && matchesQuery;
      }),
    [query, health]
  );

  const totalMrr = activeClients.reduce((sum, c) => sum + c.mrr, 0);
  const totalOutstanding = activeClients.reduce((sum, c) => sum + c.outstanding, 0);
  const needsAttention = activeClients.filter((c) => c.health !== "Healthy").length;

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Active Clients</h2>
          <p className="mt-0.5 text-[13px]" style={{ color: "var(--ink-soft)" }}>
            {filtered.length} of {activeClients.length} clients — what's happening right now, not history
          </p>
        </div>
        <div
          className="flex items-center gap-2 rounded-lg border px-3 py-1.5"
          style={{ borderColor: "var(--line)", background: "var(--surface)" }}
        >
          <Search size={14} style={{ color: "var(--ink-faint)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clients…"
            className="w-40 bg-transparent text-[13px] outline-none placeholder:text-[var(--ink-faint)] sm:w-56"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Active clients", value: String(activeClients.length) },
          { label: "Monthly recurring", value: formatCurrency(totalMrr) },
          { label: "Total outstanding", value: formatCurrency(totalOutstanding) },
          { label: "Need attention", value: String(needsAttention) },
        ].map((s) => (
          <Card key={s.label} className="!p-3.5">
            <p className="text-[11px]" style={{ color: "var(--ink-faint)" }}>
              {s.label}
            </p>
            <p className="mt-1 font-display text-lg font-semibold">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {HEALTHS.map((h) => (
          <button
            key={h}
            onClick={() => setHealth(h)}
            className="rounded-full border px-3 py-1 text-[12px] font-medium transition"
            style={{
              borderColor: health === h ? "var(--primary)" : "var(--line)",
              background: health === h ? "var(--primary-soft)" : "var(--surface)",
              color: health === h ? "var(--primary-dark)" : "var(--ink-soft)",
            }}
          >
            {h}
          </button>
        ))}
      </div>

      <Card padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-[13px]">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}>
                {["Client", "Health", "Project / Service", "MRR", "Outstanding", "Next action", "Last activity"].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-[11.5px] font-medium first:pl-5">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => navigate(`/clients/${c.id}`)}
                  className="cursor-pointer border-b transition last:border-0 hover:bg-[var(--line-soft)]"
                  style={{ borderColor: "var(--line-soft)" }}
                >
                  <td className="px-4 py-3 pl-5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                        style={{ background: "var(--primary-dark)" }}
                      >
                        {c.initials}
                      </div>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4">
                    <Badge tone={healthTone(c.health)}>{c.health}</Badge>
                  </td>
                  <td className="px-4" style={{ color: "var(--ink-soft)" }}>
                    {c.project !== "—" ? c.project : c.service}
                  </td>
                  <td className="px-4">{c.mrr ? formatCurrency(c.mrr) : "—"}</td>
                  <td className="px-4" style={{ color: c.outstanding ? "var(--danger)" : "var(--ink-soft)" }}>
                    {c.outstanding ? formatCurrency(c.outstanding) : "—"}
                  </td>
                  <td className="px-4" style={{ color: "var(--ink-soft)" }}>
                    {c.nextAction}
                  </td>
                  <td className="px-4 pr-5" style={{ color: "var(--ink-faint)" }}>
                    {c.lastActivity}
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-[13px]" style={{ color: "var(--ink-faint)" }}>
                    <Users2 size={18} className="mx-auto mb-2" />
                    No clients match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
