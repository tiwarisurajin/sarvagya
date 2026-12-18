import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardHeader } from "../ui/Card";
import { revenueSeries } from "../../data/mock";
import { formatCurrency, formatFull } from "../../lib/format";

const RANGES = ["7D", "30D", "3M", "6M", "1Y"] as const;
type Range = (typeof RANGES)[number];

export function RevenueChart() {
  const [range, setRange] = useState<Range>("6M");
  const data = revenueSeries[range];

  return (
    <Card>
      <CardHeader
        title="Revenue & profitability"
        subtitle="Revenue, expenses, and profit over time"
        action={
          <div className="flex rounded-lg border p-0.5" style={{ borderColor: "var(--line)" }}>
            {RANGES.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className="rounded-md px-2 py-1 text-[11.5px] font-medium transition"
                style={{
                  background: range === r ? "var(--primary)" : "transparent",
                  color: range === r ? "#fff" : "var(--ink-soft)",
                }}
              >
                {r}
              </button>
            ))}
          </div>
        }
      />
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.28} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--danger)" stopOpacity={0.16} />
                <stop offset="100%" stopColor="var(--danger)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: "var(--ink-faint)" }}
              axisLine={{ stroke: "var(--line)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "var(--ink-faint)" }}
              tickFormatter={(v) => formatCurrency(v)}
              axisLine={false}
              tickLine={false}
              width={54}
            />
            <Tooltip
              formatter={(value, name) => [formatFull(Number(value)), String(name)]}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: 10,
                fontSize: 12,
              }}
            />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="var(--primary)" strokeWidth={2} fill="url(#revFill)" />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="var(--danger)" strokeWidth={1.5} fill="url(#expFill)" />
            <Area type="monotone" dataKey="profit" name="Profit" stroke="var(--info)" strokeWidth={1.5} fill="transparent" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
