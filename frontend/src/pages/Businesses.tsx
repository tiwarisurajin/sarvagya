import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, LayoutGrid, List as ListIcon, ExternalLink } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge, businessTone } from "../components/ui/Badge";
import { businesses } from "../data/businesses";
import { formatCurrency } from "../lib/format";
import type { BusinessStatus } from "../types";

const STATUSES = ["All", "Potential Clients", "Ongoing Negotiations", "Past Clients", "Inactive Businesses"] as const;
type RecordView = (typeof STATUSES)[number];

const PATH_VIEW: Record<string, RecordView> = {
  "/potential-clients": "Potential Clients",
  "/negotiations": "Ongoing Negotiations",
  "/past-clients": "Past Clients",
  "/inactive-businesses": "Inactive Businesses",
};

function readLiveStatus(): Record<string, BusinessStatus> {
  try {
    return JSON.parse(localStorage.getItem("sarvagya-business-status") || "{}");
  } catch {
    return {};
  }
}

export function Businesses() {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RecordView>(PATH_VIEW[location.pathname] ?? "All");
  const [view, setView] = useState<"table" | "list">("table");
  const liveStatus = useMemo(readLiveStatus, []);

  const filtered = useMemo(() => {
    return businesses.filter((b) => {
      const effectiveStatus = liveStatus[b.id] || b.status;
      const matchesStatus =
        status === "All" ||
        (status === "Potential Clients" && ["Discovered", "Researching", "Prospect", "Potential Client"].includes(effectiveStatus)) ||
        (status === "Ongoing Negotiations" && ["Opportunity", "Engaged"].includes(effectiveStatus)) ||
        (status === "Past Clients" && effectiveStatus === "Past Client") ||
        (status === "Inactive Businesses" && ["Inactive", "Lost"].includes(effectiveStatus));
      const matchesQuery =
        !query.trim() ||
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.industry.toLowerCase().includes(query.toLowerCase()) ||
        b.location.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [query, status, liveStatus]);

  const pageTitle = status === "All" ? "Business Records" : status;

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{pageTitle}</h2>
          <p className="mt-0.5 text-[13px]" style={{ color: "var(--ink-soft)" }}>
            {filtered.length} of {businesses.length} businesses
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-2 rounded-lg border px-3 py-1.5"
            style={{ borderColor: "var(--line)", background: "var(--surface)" }}
          >
            <Search size={14} style={{ color: "var(--ink-faint)" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search businesses…"
              className="w-40 bg-transparent text-[13px] outline-none placeholder:text-[var(--ink-faint)] sm:w-56"
            />
          </div>
          <div className="flex rounded-lg border p-0.5" style={{ borderColor: "var(--line)" }}>
            <button
              onClick={() => setView("table")}
              className="flex h-7 w-7 items-center justify-center rounded-md"
              style={{ background: view === "table" ? "var(--primary)" : "transparent", color: view === "table" ? "#fff" : "var(--ink-soft)" }}
            >
              <ListIcon size={14} />
            </button>
            <button
              onClick={() => setView("list")}
              className="flex h-7 w-7 items-center justify-center rounded-md"
              style={{ background: view === "list" ? "var(--primary)" : "transparent", color: view === "list" ? "#fff" : "var(--ink-soft)" }}
            >
              <LayoutGrid size={14} />
            </button>
          </div>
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

      {view === "table" ? (
        <Card padded={false}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-[13px]">
              <thead>
                <tr className="border-b text-left" style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}>
                  {["Business", "Status", "Industry", "Location", "Size", "Value", "Next action", "Last activity"].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-[11.5px] font-medium first:pl-5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr
                    key={b.id}
                    onClick={() => navigate(`/businesses/${b.id}`)}
                    className="cursor-pointer border-b transition last:border-0 hover:bg-[var(--line-soft)]"
                    style={{ borderColor: "var(--line-soft)" }}
                  >
                    <td className="px-4 py-3 pl-5">
                      <span className="font-medium">
                        {b.name}
                      </span>
                      <div className="text-[11.5px]" style={{ color: "var(--ink-faint)" }}>
                        {b.website}
                      </div>
                    </td>
                    <td className="px-4">
                      <Badge tone={businessTone(liveStatus[b.id] || b.status)}>{liveStatus[b.id] || b.status}</Badge>
                    </td>
                    <td className="px-4" style={{ color: "var(--ink-soft)" }}>
                      {b.industry}
                    </td>
                    <td className="px-4" style={{ color: "var(--ink-soft)" }}>
                      {b.location}
                    </td>
                    <td className="px-4" style={{ color: "var(--ink-soft)" }}>
                      {b.size}
                    </td>
                    <td className="px-4">
                      {b.currentValue
                        ? formatCurrency(b.currentValue)
                        : b.potentialValue
                        ? `${formatCurrency(b.potentialValue)} potential`
                        : "—"}
                    </td>
                    <td className="px-4" style={{ color: "var(--ink-soft)" }}>
                      {b.nextAction}
                    </td>
                    <td className="px-4 pr-5" style={{ color: "var(--ink-faint)" }}>
                      {b.lastActivity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <Link key={b.id} to={`/businesses/${b.id}`}>
              <Card className="h-full transition hover:shadow-md">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-medium">{b.name}</div>
                    <div className="text-[12px]" style={{ color: "var(--ink-faint)" }}>
                      {b.industry} · {b.location}
                    </div>
                  </div>
                  <Badge tone={businessTone(liveStatus[b.id] || b.status)}>{liveStatus[b.id] || b.status}</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between text-[12.5px]">
                  <span style={{ color: "var(--ink-soft)" }}>
                    {b.currentValue ? formatCurrency(b.currentValue) : b.potentialValue ? `${formatCurrency(b.potentialValue)} potential` : "No value yet"}
                  </span>
                  <span className="flex items-center gap-1" style={{ color: "var(--ink-faint)" }}>
                    {b.website}
                    <ExternalLink size={11} />
                  </span>
                </div>
                <div className="mt-2 border-t pt-2 text-[12px]" style={{ borderColor: "var(--line-soft)", color: "var(--ink-soft)" }}>
                  Next: {b.nextAction}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
