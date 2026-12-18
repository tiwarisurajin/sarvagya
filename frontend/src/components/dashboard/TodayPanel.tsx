import { CalendarClock, Users, ListChecks, RefreshCw, Inbox } from "lucide-react";
import { Card, CardHeader } from "../ui/Card";
import { todayItems } from "../../data/mock";

const ICONS: Record<string, typeof Users> = {
  meeting: Users,
  task: ListChecks,
  "follow-up": RefreshCw,
  deadline: CalendarClock,
  request: Inbox,
};

export function TodayPanel() {
  return (
    <Card>
      <CardHeader title="Today" subtitle="Tuesday, September 15" />
      <ul className="flex flex-col gap-3">
        {todayItems.map((item) => {
          const Icon = ICONS[item.kind];
          return (
            <li key={item.id} className="flex items-center gap-3">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ background: "var(--primary-soft)", color: "var(--primary-dark)" }}
              >
                <Icon size={15} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium">{item.title}</div>
                <div className="text-[12px]" style={{ color: "var(--ink-soft)" }}>
                  {item.meta}
                </div>
              </div>
              <div className="shrink-0 text-[12px] font-medium" style={{ color: "var(--ink-soft)" }}>
                {item.time}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
