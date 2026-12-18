import type {
  ActiveClient,
  ActivityItem,
  AttentionItem,
  InvoiceRow,
  Opportunity,
  ProjectRow,
  RecurringService,
  RevenuePoint,
  TodayItem,
} from "../types";

export const metrics = {
  revenue: { value: 486200, delta: 12.4, href: "/finance" },
  mrr: { value: 96500, delta: 6.1, href: "/services" },
  outstanding: { value: 128400, delta: -3.2, href: "/invoices" },
  activeClients: { value: 14, delta: 2, href: "/clients" },
  activeProjects: { value: 9, delta: 1, href: "/projects" },
  openOpportunities: { value: 11, delta: 3, href: "/opportunities" },
};

export const attentionItems: AttentionItem[] = [
  {
    id: "a1",
    kind: "invoice",
    title: "Invoice #INV-1042 is 9 days overdue",
    detail: "Meridian Health · ₹84,000",
    href: "/invoices/1042",
    severity: "high",
  },
  {
    id: "a2",
    kind: "requirement",
    title: "Requirements pending from client",
    detail: "Northwind Retail · Checkout redesign",
    href: "/requirements/nw-04",
    severity: "medium",
  },
  {
    id: "a3",
    kind: "follow-up",
    title: "Follow-up due on outreach",
    detail: "Kestrel Analytics · sent 6 days ago, no reply",
    href: "/outreach/ke-02",
    severity: "medium",
  },
  {
    id: "a4",
    kind: "proposal",
    title: "Proposal awaiting response",
    detail: "Solace Wellness · viewed 3 days ago",
    href: "/proposals/sw-01",
    severity: "low",
  },
  {
    id: "a5",
    kind: "deadline",
    title: "Project deadline in 2 days",
    detail: "Atlas Freight · API integration phase",
    href: "/projects/atlas-02",
    severity: "high",
  },
  {
    id: "a6",
    kind: "client",
    title: "Client health dropped to At Risk",
    detail: "Northwind Retail · overdue payment + missed deadline",
    href: "/clients/northwind",
    severity: "high",
  },
];

export const todayItems: TodayItem[] = [
  { id: "t1", time: "9:30 AM", kind: "meeting", title: "Discovery call — Solace Wellness", meta: "Google Meet" },
  { id: "t2", time: "11:00 AM", kind: "task", title: "Ship dashboard revamp — Atlas Freight", meta: "Project task" },
  { id: "t3", time: "1:00 PM", kind: "follow-up", title: "Follow up with Kestrel Analytics", meta: "Outreach" },
  { id: "t4", time: "3:00 PM", kind: "request", title: "Review request: homepage copy edit", meta: "Northwind Retail" },
  { id: "t5", time: "6:00 PM", kind: "deadline", title: "Deliverable due — API docs", meta: "Atlas Freight" },
];

export const activeClients: ActiveClient[] = [
  {
    id: "c1",
    name: "Atlas Freight",
    initials: "AF",
    health: "Needs Attention",
    project: "API Integration",
    service: "—",
    mrr: 0,
    outstanding: 42000,
    nextAction: "Deliver API docs",
    lastActivity: "2h ago",
  },
  {
    id: "c2",
    name: "Meridian Health",
    initials: "MH",
    health: "At Risk",
    project: "Patient Portal v2",
    service: "Monthly Development",
    mrr: 32000,
    outstanding: 84000,
    nextAction: "Collect overdue payment",
    lastActivity: "9d ago",
  },
  {
    id: "c3",
    name: "Northwind Retail",
    initials: "NR",
    health: "At Risk",
    project: "Checkout Redesign",
    service: "—",
    mrr: 0,
    outstanding: 0,
    nextAction: "Get requirements sign-off",
    lastActivity: "5h ago",
  },
  {
    id: "c4",
    name: "Solace Wellness",
    initials: "SW",
    health: "Healthy",
    project: "—",
    service: "SEO Retainer",
    mrr: 18500,
    outstanding: 0,
    nextAction: "Send monthly report",
    lastActivity: "1d ago",
  },
  {
    id: "c5",
    name: "Kestrel Analytics",
    initials: "KA",
    health: "Healthy",
    project: "Data Pipeline",
    service: "Cloud Monitoring",
    mrr: 24000,
    outstanding: 0,
    nextAction: "Sprint review Thursday",
    lastActivity: "3h ago",
  },
];

export const opportunities: Opportunity[] = [
  { id: "o1", business: "Solace Wellness", contact: "Priya Nair", value: 180000, stage: "Proposal", probability: 60, closeDate: "2026-09-28" },
  { id: "o2", business: "Bramwell & Co", contact: "Devika Rao", value: 95000, stage: "Meeting", probability: 40, closeDate: "2026-10-05" },
  { id: "o3", business: "Kestrel Analytics", contact: "Arjun Mehta", value: 240000, stage: "Negotiation", probability: 75, closeDate: "2026-09-22" },
  { id: "o4", business: "Fernway Logistics", contact: "Sana Iqbal", value: 60000, stage: "Qualified", probability: 25, closeDate: "2026-10-18" },
  { id: "o5", business: "Orbit Studio", contact: "Karan Vij", value: 120000, stage: "Contacted", probability: 15, closeDate: "2026-10-30" },
  { id: "o6", business: "Meridian Health", contact: "Dr. Anjali Seth", value: 300000, stage: "Lead", probability: 10, closeDate: "2026-11-10" },
];

export const pipelineStages: { stage: Opportunity["stage"]; count: number; value: number }[] = [
  { stage: "Lead", count: 4, value: 480000 },
  { stage: "Qualified", count: 3, value: 260000 },
  { stage: "Contacted", count: 2, value: 190000 },
  { stage: "Meeting", count: 2, value: 175000 },
  { stage: "Proposal", count: 2, value: 300000 },
  { stage: "Negotiation", count: 1, value: 240000 },
  { stage: "Won", count: 3, value: 410000 },
  { stage: "Lost", count: 1, value: 60000 },
];

export const activeProjects: ProjectRow[] = [
  { id: "p1", name: "API Integration", client: "Atlas Freight", progress: 82, deadline: "Sep 17", status: "Active", outstanding: 42000, nextAction: "Deliver API docs" },
  { id: "p2", name: "Patient Portal v2", client: "Meridian Health", progress: 55, deadline: "Oct 02", status: "Review", outstanding: 84000, nextAction: "Client review call" },
  { id: "p3", name: "Checkout Redesign", client: "Northwind Retail", progress: 28, deadline: "Oct 20", status: "Blocked", outstanding: 0, nextAction: "Awaiting requirements" },
  { id: "p4", name: "Data Pipeline", client: "Kestrel Analytics", progress: 91, deadline: "Sep 19", status: "Active", outstanding: 0, nextAction: "Sprint review" },
];

export const recurringServices: RecurringService[] = [
  { id: "s1", client: "Solace Wellness", service: "SEO Retainer", frequency: "Monthly", mrr: 18500, nextBilling: "Oct 01", status: "Active" },
  { id: "s2", client: "Kestrel Analytics", service: "Cloud Monitoring", frequency: "Monthly", mrr: 24000, nextBilling: "Oct 04", status: "Active" },
  { id: "s3", client: "Meridian Health", service: "Monthly Development", frequency: "Monthly", mrr: 32000, nextBilling: "Sep 30", status: "Active" },
  { id: "s4", client: "Orbit Studio", service: "Design Retainer", frequency: "Monthly", mrr: 22000, nextBilling: "Oct 08", status: "Paused" },
];

export const upcomingInvoices: InvoiceRow[] = [
  { id: "i1", client: "Meridian Health", number: "INV-1042", amount: 84000, dueDate: "Sep 06", status: "Overdue" },
  { id: "i2", client: "Solace Wellness", number: "INV-1051", amount: 18500, dueDate: "Sep 30", status: "Sent" },
  { id: "i3", client: "Kestrel Analytics", number: "INV-1052", amount: 24000, dueDate: "Oct 01", status: "Draft" },
  { id: "i4", client: "Atlas Freight", number: "INV-1049", amount: 42000, dueDate: "Sep 20", status: "Sent" },
];

export const recentActivity: ActivityItem[] = [
  { id: "r1", kind: "payment", text: "Payment received", entity: "Kestrel Analytics · ₹24,000", time: "2h ago" },
  { id: "r2", kind: "task", text: "Task completed", entity: "Sprint checklist · Data Pipeline", time: "3h ago" },
  { id: "r3", kind: "requirement", text: "Requirement added", entity: "Checkout Redesign · Northwind Retail", time: "5h ago" },
  { id: "r4", kind: "proposal", text: "Proposal sent", entity: "Solace Wellness", time: "1d ago" },
  { id: "r5", kind: "won", text: "Client won", entity: "Kestrel Analytics", time: "2d ago" },
  { id: "r6", kind: "meeting", text: "Meeting completed", entity: "Discovery call · Orbit Studio", time: "2d ago" },
  { id: "r7", kind: "email", text: "Outreach sent", entity: "Fernway Logistics", time: "3d ago" },
];

export const revenueSeries: Record<"7D" | "30D" | "3M" | "6M" | "1Y", RevenuePoint[]> = {
  "7D": [
    { label: "Mon", revenue: 21000, expenses: 8000, profit: 13000 },
    { label: "Tue", revenue: 18500, expenses: 7200, profit: 11300 },
    { label: "Wed", revenue: 26000, expenses: 9100, profit: 16900 },
    { label: "Thu", revenue: 15200, expenses: 6400, profit: 8800 },
    { label: "Fri", revenue: 30800, expenses: 10200, profit: 20600 },
    { label: "Sat", revenue: 9000, expenses: 3000, profit: 6000 },
    { label: "Sun", revenue: 6200, expenses: 2100, profit: 4100 },
  ],
  "30D": Array.from({ length: 10 }, (_, i) => ({
    label: `${(i + 1) * 3}`,
    revenue: 30000 + Math.round(Math.sin(i / 1.5) * 8000 + i * 1200),
    expenses: 11000 + Math.round(Math.cos(i / 2) * 2000 + i * 300),
    profit: 0,
  })).map((d) => ({ ...d, profit: d.revenue - d.expenses })),
  "3M": [
    { label: "Jul", revenue: 142000, expenses: 51000, profit: 91000 },
    { label: "Aug", revenue: 158000, expenses: 55000, profit: 103000 },
    { label: "Sep", revenue: 186200, expenses: 62000, profit: 124200 },
  ],
  "6M": [
    { label: "Apr", revenue: 98000, expenses: 40000, profit: 58000 },
    { label: "May", revenue: 112000, expenses: 43000, profit: 69000 },
    { label: "Jun", revenue: 125000, expenses: 46000, profit: 79000 },
    { label: "Jul", revenue: 142000, expenses: 51000, profit: 91000 },
    { label: "Aug", revenue: 158000, expenses: 55000, profit: 103000 },
    { label: "Sep", revenue: 186200, expenses: 62000, profit: 124200 },
  ],
  "1Y": [
    { label: "Oct", revenue: 72000, expenses: 30000, profit: 42000 },
    { label: "Nov", revenue: 80000, expenses: 32000, profit: 48000 },
    { label: "Dec", revenue: 91000, expenses: 35000, profit: 56000 },
    { label: "Jan", revenue: 76000, expenses: 31000, profit: 45000 },
    { label: "Feb", revenue: 84000, expenses: 33000, profit: 51000 },
    { label: "Mar", revenue: 97000, expenses: 37000, profit: 60000 },
    { label: "Apr", revenue: 98000, expenses: 40000, profit: 58000 },
    { label: "May", revenue: 112000, expenses: 43000, profit: 69000 },
    { label: "Jun", revenue: 125000, expenses: 46000, profit: 79000 },
    { label: "Jul", revenue: 142000, expenses: 51000, profit: 91000 },
    { label: "Aug", revenue: 158000, expenses: 55000, profit: 103000 },
    { label: "Sep", revenue: 186200, expenses: 62000, profit: 124200 },
  ],
};

export const searchIndex = [
  { type: "Client", name: "Atlas Freight", meta: "Active · API Integration", href: "/clients/atlas-freight" },
  { type: "Client", name: "Meridian Health", meta: "At Risk · Patient Portal v2", href: "/clients/meridian-health" },
  { type: "Opportunity", name: "Solace Wellness", meta: "Proposal · ₹1,80,000", href: "/opportunities/o1" },
  { type: "Invoice", name: "INV-1042", meta: "Overdue · Meridian Health", href: "/invoices/1042" },
  { type: "Project", name: "Checkout Redesign", meta: "Blocked · Northwind Retail", href: "/projects/p3" },
  { type: "Prospect", name: "Fernway Logistics", meta: "Qualifying", href: "/prospects/fernway" },
];
