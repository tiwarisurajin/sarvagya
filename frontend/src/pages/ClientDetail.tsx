import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Star, FolderKanban, RefreshCcw, Clock, Wallet } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Badge, healthTone, projectTone, invoiceTone } from "../components/ui/Badge";
import { activeClients, activeProjects, recurringServices, upcomingInvoices, recentActivity } from "../data/mock";
import { formatCurrency } from "../lib/format";

const TABS = ["Overview", "Projects", "Services", "Invoices", "Activity"] as const;
type Tab = (typeof TABS)[number];

export function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("Overview");

  const client = activeClients.find((c) => c.id === id);
  if (!client)
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <p style={{ color: "var(--ink-soft)" }}>Client not found.</p>
        <Link to="/clients" className="mt-3 inline-block text-[13px] font-medium" style={{ color: "var(--primary)" }}>
          Back to Active Clients
        </Link>
      </div>
    );

  const projects = activeProjects.filter((p) => p.client === client.name);
  const services = recurringServices.filter((s) => s.client === client.name);
  const invoices = upcomingInvoices.filter((i) => i.client === client.name);
  const activity = recentActivity.filter((a) => a.entity.includes(client.name));
  const totalMrr = services.reduce((s, x) => s + x.mrr, 0);

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-4">
      <button
        onClick={() => navigate(-1)}
        className="flex w-fit items-center gap-1.5 text-[12.5px] font-medium"
        style={{ color: "var(--ink-soft)" }}
      >
        <ArrowLeft size={14} /> Back
      </button>

      <div className="rounded-2xl border p-5" style={{ borderColor: "var(--line)", background: "var(--surface)", boxShadow: "var(--shadow-sm)" }}>
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display font-semibold text-white"
              style={{ background: "var(--primary-dark)" }}
            >
              {client.initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-semibold tracking-tight">{client.name}</h1>
                <Badge tone={healthTone(client.health)}>{client.health}</Badge>
              </div>
              <p className="mt-1 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
                Active client · last activity {client.lastActivity}
              </p>
            </div>
          </div>
          <Link
            to="/businesses"
            className="rounded-lg border px-3 py-2 text-[12px] font-medium"
            style={{ borderColor: "var(--line)" }}
          >
            View business record
          </Link>
        </div>

        <div className="mt-4 rounded-lg border p-3" style={{ borderColor: "var(--line)", background: "var(--primary-soft)" }}>
          <div className="flex items-center gap-1.5 text-[12px] font-medium" style={{ color: "var(--primary-dark)" }}>
            <Star size={13} /> Next action
          </div>
          <div className="mt-1 text-[13px]" style={{ color: "var(--primary-dark)" }}>
            {client.nextAction}
          </div>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto border-b" style={{ borderColor: "var(--line)" }}>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="shrink-0 border-b-2 px-3 py-2 text-[13px] font-medium"
            style={{ borderColor: tab === t ? "var(--primary)" : "transparent", color: tab === t ? "var(--primary-dark)" : "var(--ink-soft)" }}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { label: "Monthly recurring", value: formatCurrency(totalMrr) },
            { label: "Outstanding", value: formatCurrency(client.outstanding) },
            { label: "Active projects", value: String(projects.length) },
          ].map((m) => (
            <Card key={m.label}>
              <p className="text-[11px]" style={{ color: "var(--ink-faint)" }}>{m.label}</p>
              <p className="mt-1 font-display text-xl font-semibold">{m.value}</p>
            </Card>
          ))}
        </div>
      )}

      {tab === "Projects" && (
        <Card padded={false}>
          <div className="p-5 pb-3"><CardHeader title="Projects" icon={FolderKanban} /></div>
          {projects.length ? (
            <div className="flex flex-col gap-3 px-5 pb-5">
              {projects.map((p) => (
                <div key={p.id} className="rounded-xl border p-4" style={{ borderColor: "var(--line)" }}>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[13.5px]">{p.name}</span>
                    <Badge tone={projectTone(p.status)}>{p.status}</Badge>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full" style={{ background: "var(--line-soft)" }}>
                    <div className="h-full rounded-full" style={{ width: `${p.progress}%`, background: "var(--primary)" }} />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[11.5px]" style={{ color: "var(--ink-faint)" }}>
                    <span>{p.progress}% complete</span>
                    <span>Due {p.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-[13px]" style={{ color: "var(--ink-faint)" }}>No active projects for this client.</div>
          )}
        </Card>
      )}

      {tab === "Services" && (
        <Card padded={false}>
          <div className="p-5 pb-3"><CardHeader title="Services & Maintenance" icon={RefreshCcw} subtitle={`${formatCurrency(totalMrr)} monthly recurring`} /></div>
          {services.length ? (
            <div className="flex flex-col gap-2.5 px-5 pb-5">
              {services.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-xl border p-3.5" style={{ borderColor: "var(--line)" }}>
                  <div>
                    <p className="font-medium text-[13px]">{s.service}</p>
                    <p className="text-[11.5px]" style={{ color: "var(--ink-faint)" }}>{s.frequency} · next billing {s.nextBilling}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-[13px]">{formatCurrency(s.mrr)}</p>
                    <Badge tone={s.status === "Active" ? "success" : "neutral"}>{s.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-[13px]" style={{ color: "var(--ink-faint)" }}>No recurring services yet.</div>
          )}
        </Card>
      )}

      {tab === "Invoices" && (
        <Card padded={false}>
          <div className="p-5 pb-3"><CardHeader title="Invoices" icon={Wallet} /></div>
          {invoices.length ? (
            <div className="overflow-x-auto px-5 pb-5">
              <table className="w-full min-w-[500px] border-collapse text-[13px]">
                <thead>
                  <tr className="border-b text-left" style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}>
                    {["Invoice", "Amount", "Due date", "Status"].map((h) => (
                      <th key={h} className="py-2 text-[11.5px] font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((i) => (
                    <tr key={i.id} className="border-b last:border-0" style={{ borderColor: "var(--line-soft)" }}>
                      <td className="py-2.5 font-medium">{i.number}</td>
                      <td>{formatCurrency(i.amount)}</td>
                      <td style={{ color: "var(--ink-soft)" }}>{i.dueDate}</td>
                      <td><Badge tone={invoiceTone(i.status)}>{i.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-[13px]" style={{ color: "var(--ink-faint)" }}>No invoices on file for this client.</div>
          )}
        </Card>
      )}

      {tab === "Activity" && (
        <Card>
          <CardHeader title="Recent activity" icon={Clock} />
          {activity.length ? (
            <div className="flex flex-col gap-3">
              {activity.map((a) => (
                <div key={a.id} className="flex items-start justify-between gap-4 border-b pb-3 last:border-0" style={{ borderColor: "var(--line-soft)" }}>
                  <div>
                    <span className="text-[13px]">{a.text}</span>
                    <p className="text-[11.5px]" style={{ color: "var(--ink-faint)" }}>{a.entity}</p>
                  </div>
                  <span className="shrink-0 text-[11.5px]" style={{ color: "var(--ink-faint)" }}>{a.time}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center text-[13px]" style={{ color: "var(--ink-faint)" }}>Nothing recorded yet.</div>
          )}
        </Card>
      )}
    </div>
  );
}
