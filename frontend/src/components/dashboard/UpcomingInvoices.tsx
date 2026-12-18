import { Link } from "react-router-dom";
import { Card, CardHeader } from "../ui/Card";
import { Badge, invoiceTone } from "../ui/Badge";
import { upcomingInvoices } from "../../data/mock";
import { formatCurrency } from "../../lib/format";

export function UpcomingInvoices() {
  return (
    <Card>
      <CardHeader
        title="Upcoming invoices"
        action={
          <Link to="/invoices" className="text-[12.5px] font-medium" style={{ color: "var(--primary)" }}>
            View all
          </Link>
        }
      />
      <ul className="flex flex-col divide-y" style={{ borderColor: "var(--line-soft)" }}>
        {upcomingInvoices.map((inv) => (
          <li key={inv.id} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
            <Link to={`/invoices/${inv.id}`} className="min-w-0">
              <div className="truncate text-[13px] font-medium">{inv.client}</div>
              <div className="text-[12px]" style={{ color: "var(--ink-soft)" }}>
                {inv.number} · Due {inv.dueDate}
              </div>
            </Link>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className="text-[13px] font-medium">{formatCurrency(inv.amount)}</span>
              <Badge tone={invoiceTone(inv.status)}>{inv.status}</Badge>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
