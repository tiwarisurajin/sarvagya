import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, FolderKanban } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge, projectTone } from "../components/ui/Badge";
import { activeProjects, activeClients } from "../data/mock";
import { formatCurrency } from "../lib/format";

const STATUSES = ["All", "Planning", "Active", "Review", "Blocked", "Delivered", "Completed"] as const;

export function Projects() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("All");

  const filtered = useMemo(
    () =>
      activeProjects.filter((p) => {
        const matchesStatus = status === "All" || p.status === status;
        const matchesQuery = !query.trim() || p.name.toLowerCase().includes(query.toLowerCase()) || p.client.toLowerCase().includes(query.toLowerCase());
        return matchesStatus && matchesQuery;
      }),
    [query, status]
  );

  function openClient(clientName: string) {
    const client = activeClients.find((c) => c.name === clientName);
    if (client) navigate(`/clients/${client.id}`);
  }

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Projects</h2>
          <p className="mt-0.5 text-[13px]" style={{ color: "var(--ink-soft)" }}>
            {filtered.length} of {activeProjects.length} projects — fixed-scope work, separate from recurring services
          </p>
        </div>
        <div
          className="flex items-center gap-2 rounded-lg border px-3 py-1.5"
          style={{ borderColor: "var(--line)", background: "var(--surface)" }}
        >
          <Search size={14} style={{ color: "var(--ink-faint)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or clients…"
            className="w-44 bg-transparent text-[13px] outline-none placeholder:text-[var(--ink-faint)] sm:w-64"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className="rounded-full border px-3 py-1 text-[12px] font-medium transition"
            style={{
              borderColor: status === s ? "var(--primary)" : "var(--line)",
              background: status === s ? "var(--primary-soft)" : "var(--surface)",
              color: status === s ? "var(--primary-dark)" : "var(--ink-soft)",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <Card
              key={p.id}
              onClick={() => openClient(p.client)}
              className="cursor-pointer transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-[14px]">{p.name}</p>
                  <p className="text-[12px]" style={{ color: "var(--ink-faint)" }}>{p.client}</p>
                </div>
                <Badge tone={projectTone(p.status)}>{p.status}</Badge>
              </div>
              <div className="mt-3.5 h-1.5 rounded-full" style={{ background: "var(--line-soft)" }}>
                <div className="h-full rounded-full" style={{ width: `${p.progress}%`, background: "var(--primary)" }} />
              </div>
              <div className="mt-1.5 flex justify-between text-[11.5px]" style={{ color: "var(--ink-faint)" }}>
                <span>{p.progress}% complete</span>
                <span>Due {p.deadline}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t pt-2.5 text-[12px]" style={{ borderColor: "var(--line-soft)" }}>
                <span style={{ color: "var(--ink-soft)" }}>{p.nextAction}</span>
                {p.outstanding > 0 && <span style={{ color: "var(--danger)" }}>{formatCurrency(p.outstanding)} due</span>}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="py-12 text-center">
          <FolderKanban size={18} className="mx-auto mb-2" style={{ color: "var(--ink-faint)" }} />
          <p className="text-[13px]" style={{ color: "var(--ink-faint)" }}>No projects match this filter.</p>
        </Card>
      )}
    </div>
  );
}
