import { useState } from "react";
import { RefreshCcw, Pause, Play } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { recurringServices as baseServices } from "../data/mock";
import { formatCurrency } from "../lib/format";

const KEY = "sarvagya-service-status";

function load(): Record<string, "Active" | "Paused"> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function Services() {
  const [overrides, setOverrides] = useState<Record<string, "Active" | "Paused">>(load);

  const services = baseServices.map((s) => ({ ...s, status: overrides[s.id] || s.status }));
  const totalMrr = services.filter((s) => s.status === "Active").reduce((sum, s) => sum + s.mrr, 0);

  function toggle(id: string, current: string) {
    const next = { ...overrides, [id]: current === "Active" ? "Paused" : ("Active" as const) };
    setOverrides(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  return (
    <div className="mx-auto flex max-w-[1000px] flex-col gap-4">
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Services & Maintenance</h2>
        <p className="mt-0.5 text-[13px]" style={{ color: "var(--ink-soft)" }}>
          Recurring work, separate from fixed-scope projects — {formatCurrency(totalMrr)} monthly recurring across {services.filter((s) => s.status === "Active").length} active services
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {services.map((s) => (
          <Card key={s.id} className="flex items-center justify-between !p-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ background: "var(--primary-soft)", color: "var(--primary-dark)" }}
              >
                <RefreshCcw size={16} />
              </div>
              <div>
                <p className="font-medium text-[13.5px]">{s.service}</p>
                <p className="text-[12px]" style={{ color: "var(--ink-soft)" }}>
                  {s.client} · {s.frequency} · next billing {s.nextBilling}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="font-medium text-[13.5px]">{formatCurrency(s.mrr)}</p>
                <Badge tone={s.status === "Active" ? "success" : "neutral"}>{s.status}</Badge>
              </div>
              <button
                onClick={() => toggle(s.id, s.status)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border"
                style={{ borderColor: "var(--line)" }}
                title={s.status === "Active" ? "Pause service" : "Resume service"}
              >
                {s.status === "Active" ? <Pause size={13} /> : <Play size={13} />}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
