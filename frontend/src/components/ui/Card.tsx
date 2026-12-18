import type { HTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function Card({
  children,
  className = "",
  padded = true,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode; padded?: boolean }) {
  return (
    <div
      className={`rounded-xl border ${padded ? "p-4 sm:p-5" : ""} ${className}`}
      style={{ background: "var(--surface)", borderColor: "var(--line)", boxShadow: "var(--shadow-sm)" }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  action,
  subtitle,
  icon: Icon,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="mb-3.5 flex items-start justify-between gap-3">
      <div className="flex items-center gap-2">
        {Icon && <Icon size={16} style={{ color: "var(--ink-soft)" }} />}
        <div>
          <h3 className="font-display text-[14.5px] font-semibold tracking-tight">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}
