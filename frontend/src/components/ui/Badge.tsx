const TONE: Record<string, { bg: string; fg: string }> = {
  success: { bg: "color-mix(in srgb, var(--success) 14%, transparent)", fg: "var(--success)" },
  warning: { bg: "color-mix(in srgb, var(--warning) 16%, transparent)", fg: "var(--warning)" },
  danger: { bg: "color-mix(in srgb, var(--danger) 14%, transparent)", fg: "var(--danger)" },
  info: { bg: "color-mix(in srgb, var(--info) 14%, transparent)", fg: "var(--info)" },
  neutral: { bg: "var(--line-soft)", fg: "var(--ink-soft)" },
  primary: { bg: "var(--primary-soft)", fg: "var(--primary-dark)" },
};

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof TONE; children: React.ReactNode }) {
  const t = TONE[tone];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11.5px] font-medium"
      style={{ background: t.bg, color: t.fg }}
    >
      {children}
    </span>
  );
}

export function healthTone(health: string): keyof typeof TONE {
  switch (health) {
    case "Healthy":
      return "success";
    case "Needs Attention":
      return "warning";
    case "At Risk":
      return "danger";
    default:
      return "neutral";
  }
}

export function invoiceTone(status: string): keyof typeof TONE {
  switch (status) {
    case "Paid":
      return "success";
    case "Overdue":
      return "danger";
    case "Sent":
      return "info";
    case "Partial":
      return "warning";
    default:
      return "neutral";
  }
}

export function projectTone(status: string): keyof typeof TONE {
  switch (status) {
    case "Active":
      return "success";
    case "Blocked":
      return "danger";
    case "Review":
      return "info";
    case "Completed":
    case "Delivered":
      return "primary";
    default:
      return "neutral";
  }
}

export function businessTone(status: string): keyof typeof TONE {
  switch (status) {
    case "Client":
      return "success";
    case "Opportunity":
      return "primary";
    case "Prospect":
      return "info";
    case "Researching":
    case "Discovered":
      return "neutral";
    case "Past Client":
      return "info";
    case "Lost":
    case "Inactive":
      return "danger";
    default:
      return "neutral";
  }
}
