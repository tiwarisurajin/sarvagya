import { Link } from "react-router-dom";
import { Card, CardHeader } from "../ui/Card";
import { Badge, projectTone } from "../ui/Badge";
import { activeProjects } from "../../data/mock";
import { formatCurrency } from "../../lib/format";

export function ActiveProjectsTable() {
  return (
    <Card padded={false}>
      <div className="p-4 sm:p-5">
        <CardHeader
          title="Active projects"
          subtitle={`${activeProjects.length} in progress`}
          action={
            <Link to="/projects" className="text-[12.5px] font-medium" style={{ color: "var(--primary)" }}>
              View all
            </Link>
          }
        />
      </div>
      <div className="overflow-x-auto px-4 pb-4 sm:px-5 sm:pb-5">
        <table className="w-full min-w-[560px] border-collapse text-[13px]">
          <thead>
            <tr className="text-left" style={{ color: "var(--ink-faint)" }}>
              {["Project", "Client", "Progress", "Deadline", "Status", "Outstanding"].map((h) => (
                <th key={h} className="pb-2 text-[11.5px] font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeProjects.map((p) => (
              <tr
                key={p.id}
                className="border-t transition hover:bg-[var(--line-soft)]"
                style={{ borderColor: "var(--line-soft)" }}
              >
                <td className="py-2.5">
                  <Link to={`/projects/${p.id}`} className="font-medium">
                    {p.name}
                  </Link>
                </td>
                <td style={{ color: "var(--ink-soft)" }}>{p.client}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 rounded-full" style={{ background: "var(--line-soft)" }}>
                      <div
                        className="h-1.5 rounded-full"
                        style={{ width: `${p.progress}%`, background: "var(--primary)" }}
                      />
                    </div>
                    <span className="text-[12px]" style={{ color: "var(--ink-soft)" }}>
                      {p.progress}%
                    </span>
                  </div>
                </td>
                <td style={{ color: "var(--ink-soft)" }}>{p.deadline}</td>
                <td>
                  <Badge tone={projectTone(p.status)}>{p.status}</Badge>
                </td>
                <td style={{ color: p.outstanding ? "var(--danger)" : "var(--ink-soft)" }}>
                  {p.outstanding ? formatCurrency(p.outstanding) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
