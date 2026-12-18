import { useMemo, useState } from "react";
import { Wallet, Check } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge, invoiceTone } from "../components/ui/Badge";
import { upcomingInvoices as baseInvoices } from "../data/mock";
import { formatCurrency } from "../lib/format";
import type { InvoiceRow } from "../types";

const STATUSES: (InvoiceRow["status"] | "All")[] = ["All", "Draft", "Sent", "Overdue", "Paid", "Partial"];
const KEY = "sarvagya-invoice-status";

function load(): Record<string, InvoiceRow["status"]> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function Invoices() {
  const [overrides, setOverrides] = useState<Record<string, InvoiceRow["status"]>>(load);
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("All");

  const invoices = baseInvoices.map((i) => ({ ...i, status: overrides[i.id] || i.status }));
  const filtered = useMemo(() => invoices.filter((i) => status === "All" || i.status === status), [invoices, status]);

  const totalOutstanding = invoices.filter((i) => i.status !== "Paid").reduce((s, i) => s + i.amount, 0);
  const overdueCount = invoices.filter((i) => i.status === "Overdue").length;

  function markPaid(id: string) {
    const next = { ...overrides, [id]: "Paid" as const };
    setOverrides(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-4">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Invoices</h2>
        <p className="mt-0.5 text-[13px]" style={{ color: "var(--ink-soft)" }}>
          Track-only — status reflects what's actually been paid through your own payment provider
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          { label: "Total outstanding", value: formatCurrency(totalOutstanding) },
          { label: "Overdue", value: String(overdueCount) },
          { label: "Total invoices", value: String(invoices.length) },
        ].map((s) => (
          <Card key={s.label} className="!p-3.5">
            <p className="text-[11px]" style={{ color: "var(--ink-faint)" }}>{s.label}</p>
            <p className="mt-1 font-display text-lg font-semibold">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className="rounded-full border px-3 py-1 text-[12px] font-medium transition"
            style={{
              borderColor: status === s ? "var(--primary)" : "var(--line)",
              background: status === s ? "var(--primary-soft)" : "var(--surface)",
              color: status === s ? "var(--primary-dark)" : "var(--ink-soft)",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <Card padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[13px]">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}>
                {["Invoice", "Client", "Amount", "Due date", "Status", ""].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-[11.5px] font-medium first:pl-5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((i) => (
                <tr key={i.id} className="border-b last:border-0 hover:bg-[var(--line-soft)]" style={{ borderColor: "var(--line-soft)" }}>
                  <td className="px-4 py-3 pl-5 font-medium">{i.number}</td>
                  <td className="px-4" style={{ color: "var(--ink-soft)" }}>{i.client}</td>
                  <td className="px-4">{formatCurrency(i.amount)}</td>
                  <td className="px-4" style={{ color: "var(--ink-soft)" }}>{i.dueDate}</td>
                  <td className="px-4"><Badge tone={invoiceTone(i.status)}>{i.status}</Badge></td>
                  <td className="px-4 pr-5 text-right">
                    {i.status !== "Paid" && (
                      <button
                        onClick={() => markPaid(i.id)}
                        className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium"
                        style={{ borderColor: "var(--line)" }}
                      >
                        <Check size={12} /> Mark paid
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-[13px]" style={{ color: "var(--ink-faint)" }}>
                    <Wallet size={18} className="mx-auto mb-2" />
                    No invoices in this status.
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
