import { Link } from "react-router-dom";
import { AlertTriangle, ChevronRight } from "lucide-react";
import { Card, CardHeader } from "../ui/Card";
import { attentionItems } from "../../data/mock";

const SEVERITY_COLOR: Record<string, string> = {
  high: "var(--danger)",
  medium: "var(--warning)",
  low: "var(--info)",
};

export function NeedsAttention() {
  return (
    <Card>
      <CardHeader
        title="Needs attention"
        subtitle={`${attentionItems.length} items across your business`}
        action={<AlertTriangle size={17} style={{ color: "var(--warning)" }} />}
      />
      <ul className="flex flex-col divide-y" style={{ borderColor: "var(--line-soft)" }}>
        {attentionItems.map((item) => (
          <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
            <Link to={item.href} className="group flex items-start gap-2.5">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: SEVERITY_COLOR[item.severity] }}
              />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-medium leading-snug">{item.title}</div>
                <div className="text-[12px]" style={{ color: "var(--ink-soft)" }}>
                  {item.detail}
                </div>
              </div>
              <ChevronRight
                size={15}
                className="mt-0.5 shrink-0 opacity-0 transition group-hover:opacity-100"
                style={{ color: "var(--ink-faint)" }}
              />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}
