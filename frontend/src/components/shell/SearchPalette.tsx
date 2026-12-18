import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { searchIndex } from "../../data/mock";

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return searchIndex;
    const q = query.toLowerCase();
    return searchIndex.filter(
      (r) => r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q) || r.meta.toLowerCase().includes(q)
    );
  }, [query]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof results>();
    for (const r of results) {
      if (!map.has(r.type)) map.set(r.type, []);
      map.get(r.type)!.push(r);
    }
    return map;
  }, [results]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/35 px-4 pt-24" onClick={onClose}>
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
        style={{ background: "var(--surface)", borderColor: "var(--line)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b px-4 py-3" style={{ borderColor: "var(--line)" }}>
          <Search size={17} style={{ color: "var(--ink-faint)" }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search businesses, clients, invoices, projects…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--ink-faint)]"
          />
          <button
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-[var(--line-soft)]"
          >
            <X size={14} style={{ color: "var(--ink-soft)" }} />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 && (
            <div className="px-3 py-8 text-center text-sm" style={{ color: "var(--ink-faint)" }}>
              No matches for “{query}”
            </div>
          )}
          {[...grouped.entries()].map(([type, rows]) => (
            <div key={type} className="mb-1">
              <div className="px-3 py-1.5 text-[11px] font-medium" style={{ color: "var(--ink-faint)" }}>
                {type}
              </div>
              {rows.map((r) => (
                <button
                  key={r.href}
                  onClick={onClose}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition hover:bg-[var(--line-soft)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-medium">{r.name}</div>
                    <div className="truncate text-xs" style={{ color: "var(--ink-soft)" }}>
                      {r.meta}
                    </div>
                  </div>
                  <ArrowRight size={14} style={{ color: "var(--ink-faint)" }} className="shrink-0" />
                </button>
              ))}
            </div>
          ))}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 text-[11px]"
          style={{ borderColor: "var(--line)", color: "var(--ink-faint)" }}
        >
          <span>Navigate with ↑↓, open with ↵</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
