import { Link } from "react-router-dom";
import { Card, CardHeader } from "../ui/Card";
import { Badge, healthTone } from "../ui/Badge";
import { activeClients } from "../../data/mock";
import { formatCurrency } from "../../lib/format";

export function ActiveClientsTable() {
  return (
    <Card padded={false}>
      <div className="p-4 sm:p-5">
        <CardHeader
          title="Active clients"
          subtitle={`${activeClients.length} clients in delivery`}
          action={
            <Link to="/clients" className="text-[12.5px] font-medium" style={{ color: "var(--primary)" }}>
              View all
            </Link>
          }
        />
      </div>
      <div className="overflow-x-auto px-4 pb-4 sm:px-5 sm:pb-5">
        <table className="w-full min-w-[640px] border-collapse text-[13px]">
          <thead>
            <tr className="text-left" style={{ color: "var(--ink-faint)" }}>
              {["Client", "Health", "Project / Service", "MRR", "Outstanding", "Next action"].map((h) => (
                <th key={h} className="pb-2 text-[11.5px] font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeClients.map((c) => (
              <tr
                key={c.id}
                className="border-t transition hover:bg-[var(--line-soft)]"
                style={{ borderColor: "var(--line-soft)" }}
              >
                <td className="py-2.5">
                  <Link to={`/clients/${c.id}`} className="flex items-center gap-2.5">
                    <div
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                      style={{ background: "var(--primary-dark)" }}
                    >
                      {c.initials}
                    </div>
                    <span className="font-medium">{c.name}</span>
                  </Link>
                </td>
                <td>
                  <Badge tone={healthTone(c.health)}>{c.health}</Badge>
                </td>
                <td style={{ color: "var(--ink-soft)" }}>
                  {c.project !== "—" ? c.project : c.service}
                </td>
                <td>{c.mrr ? formatCurrency(c.mrr) : "—"}</td>
                <td style={{ color: c.outstanding ? "var(--danger)" : "var(--ink-soft)" }}>
                  {c.outstanding ? formatCurrency(c.outstanding) : "—"}
                </td>
                <td style={{ color: "var(--ink-soft)" }}>{c.nextAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
