import {
  Mail,
  Target,
  Users,
  FileSignature,
  Trophy,
  ClipboardList,
  FolderKanban,
  Receipt,
  CreditCard,
  CheckSquare,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader } from "../ui/Card";
import { recentActivity } from "../../data/mock";

const ICONS: Record<string, LucideIcon> = {
  email: Mail,
  prospect: Target,
  meeting: Users,
  proposal: FileSignature,
  won: Trophy,
  requirement: ClipboardList,
  project: FolderKanban,
  invoice: Receipt,
  payment: CreditCard,
  task: CheckSquare,
};

export function RecentActivity() {
  return (
    <Card>
      <CardHeader title="Recent activity" />
      <ul className="flex flex-col gap-3.5">
        {recentActivity.map((item) => {
          const Icon = ICONS[item.kind];
          return (
            <li key={item.id} className="flex items-start gap-2.5">
              <div
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                style={{ background: "var(--line-soft)", color: "var(--ink-soft)" }}
              >
                <Icon size={13} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px]">
                  <span className="font-medium">{item.text}</span>
                </div>
                <div className="text-[12px]" style={{ color: "var(--ink-soft)" }}>
                  {item.entity}
                </div>
              </div>
              <div className="shrink-0 text-[11.5px]" style={{ color: "var(--ink-faint)" }}>
                {item.time}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
