import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";

const ACTIONS = [
  "Add Business",
  "Add Contact",
  "Create Prospect",
  "Create Opportunity",
  "Create Outreach",
  "Create Proposal",
  "Add Client",
  "Create Project",
  "Create Service",
  "Create Request",
  "Add Requirement",
  "Create Deliverable",
  "Create Task",
  "Create Invoice",
  "Log Payment",
  "Add Expense",
  "Log Time",
  "Log Communication",
  "Upload Document",
];

export function QuickCreateMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium text-white shadow-sm transition hover:opacity-90"
        style={{ background: "var(--primary)" }}
      >
        <Plus size={16} />
        <span className="hidden sm:inline">Quick create</span>
      </button>
      {open && (
        <div
          className="absolute right-0 z-50 mt-2 max-h-80 w-60 overflow-y-auto rounded-xl border py-1.5 shadow-lg"
          style={{ background: "var(--surface)", borderColor: "var(--line)" }}
        >
          {ACTIONS.map((a) => (
            <button
              key={a}
              onClick={() => setOpen(false)}
              className="block w-full px-3.5 py-2 text-left text-[13px] transition hover:bg-[var(--line-soft)]"
            >
              {a}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
