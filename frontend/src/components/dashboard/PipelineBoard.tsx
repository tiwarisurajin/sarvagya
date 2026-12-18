import { Link } from "react-router-dom";
import { Card, CardHeader } from "../ui/Card";
import { pipelineStages } from "../../data/mock";
import { formatCurrency } from "../../lib/format";

export function PipelineBoard() {
  const maxCount = Math.max(...pipelineStages.map((s) => s.count));

  return (
    <Card>
      <CardHeader
        title="Sales pipeline"
        subtitle="Opportunities by stage"
        action={
          <Link to="/opportunities" className="text-[12.5px] font-medium" style={{ color: "var(--primary)" }}>
            View all
          </Link>
        }
      />
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
        {pipelineStages.map((s) => (
          <Link
            key={s.stage}
            to="/opportunities"
            className="flex flex-col rounded-lg border p-2.5 transition hover:shadow-sm"
            style={{ borderColor: "var(--line)" }}
          >
            <span className="truncate text-[11px] font-medium" style={{ color: "var(--ink-soft)" }}>
              {s.stage}
            </span>
            <span className="mt-1 font-display text-lg font-semibold">{s.count}</span>
            <span className="text-[11px]" style={{ color: "var(--ink-faint)" }}>
              {formatCurrency(s.value)}
            </span>
            <div className="mt-2 h-1 rounded-full" style={{ background: "var(--line-soft)" }}>
              <div
                className="h-1 rounded-full"
                style={{
                  width: `${(s.count / maxCount) * 100}%`,
                  background: s.stage === "Won" ? "var(--success)" : s.stage === "Lost" ? "var(--danger)" : "var(--primary)",
                }}
              />
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
}
