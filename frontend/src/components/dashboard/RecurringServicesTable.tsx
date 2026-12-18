import { Link } from "react-router-dom";
import { Card, CardHeader } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { recurringServices } from "../../data/mock";
import { formatCurrency } from "../../lib/format";

export function RecurringServicesTable() {
  return (
    <Card padded={false}>
      <div className="p-4 sm:p-5">
        <CardHeader
          title="Recurring services"
          subtitle="Active retainers & maintenance"
          action={
            <Link to="/services" className="text-[12.5px] font-medium" style={{ color: "var(--primary)" }}>
              View all
            </Link>
          }
        />
      </div>
      <div className="overflow-x-auto px-4 pb-4 sm:px-5 sm:pb-5">
        <table className="w-full min-w-[520px] border-collapse text-[13px]">
          <thead>
            <tr className="text-left" style={{ color: "var(--ink-faint)" }}>
              {["Client", "Service", "Frequency", "MRR", "Next billing", "Status"].map((h) => (
                <th key={h} className="pb-2 text-[11.5px] font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recurringServices.map((s) => (
              <tr
                key={s.id}
                className="border-t transition hover:bg-[var(--line-soft)]"
                style={{ borderColor: "var(--line-soft)" }}
              >
                <td className="py-2.5 font-medium">{s.client}</td>
                <td style={{ color: "var(--ink-soft)" }}>{s.service}</td>
                <td style={{ color: "var(--ink-soft)" }}>{s.frequency}</td>
                <td>{formatCurrency(s.mrr)}</td>
                <td style={{ color: "var(--ink-soft)" }}>{s.nextBilling}</td>
                <td>
                  <Badge tone={s.status === "Active" ? "success" : "neutral"}>{s.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
