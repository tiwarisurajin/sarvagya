export type Mode = "day" | "night" | "focus";

export type BusinessStatus =
  | "Discovered"
  | "Researching"
  | "Prospect"
  | "Opportunity"
  | "Client"
  | "Past Client"
  | "Lost"
  | "Inactive"
  | "Potential Client"
  | "Engaged"
  | "Active Client";

export interface Business {
  id: string;
  name: string;
  website: string;
  industry: string;
  location: string;
  size: string;
  status: BusinessStatus;
  primaryContact: string;
  potentialValue: number;
  currentValue: number;
  lastActivity: string;
  nextAction: string;
}

export interface Contact {
  id: string;
  businessId: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  profile: string;
  decisionMaker: boolean;
}

export interface ResearchNote {
  label: string;
  content: string;
}

export interface BizOpportunity {
  id: string;
  title: string;
  value: number;
  stage: string;
  closeDate: string;
}

export interface Communication {
  id: string;
  channel: "Email" | "Call" | "WhatsApp" | "Meeting";
  direction: "Outbound" | "Inbound";
  subject: string;
  time: string;
}

export interface BizProject {
  id: string;
  name: string;
  status: string;
  period: string;
}

export interface BizService {
  id: string;
  name: string;
  status: string;
  mrr: number;
}

export interface BizDocument {
  id: string;
  name: string;
  type: "Contract" | "Proposal" | "Invoice" | "Requirement" | "Deliverable" | "Other";
  date: string;
}

export interface BizActivity {
  id: string;
  text: string;
  time: string;
}

export type ClientHealth = "Healthy" | "Needs Attention" | "At Risk" | "Inactive";

export type PipelineStage =
  | "Lead"
  | "Qualified"
  | "Contacted"
  | "Meeting"
  | "Proposal"
  | "Negotiation"
  | "Won"
  | "Lost";

export interface NavLeaf {
  label: string;
  path: string;
  icon: string;
}

export interface NavGroup {
  label: string;
  items: NavLeaf[];
}

export interface ActiveClient {
  id: string;
  name: string;
  initials: string;
  health: ClientHealth;
  project: string;
  service: string;
  mrr: number;
  outstanding: number;
  nextAction: string;
  lastActivity: string;
}

export interface Opportunity {
  id: string;
  business: string;
  contact: string;
  value: number;
  stage: PipelineStage;
  probability: number;
  closeDate: string;
}

export interface ProjectRow {
  id: string;
  name: string;
  client: string;
  progress: number;
  deadline: string;
  status: "Planning" | "Active" | "Blocked" | "Review" | "Delivered" | "Completed";
  outstanding: number;
  nextAction: string;
}

export interface RecurringService {
  id: string;
  client: string;
  service: string;
  frequency: string;
  mrr: number;
  nextBilling: string;
  status: "Active" | "Paused" | "Cancelled" | "Expired";
}

export interface InvoiceRow {
  id: string;
  client: string;
  number: string;
  amount: number;
  dueDate: string;
  status: "Draft" | "Sent" | "Overdue" | "Paid" | "Partial";
}

export interface AttentionItem {
  id: string;
  kind: "invoice" | "requirement" | "follow-up" | "proposal" | "deadline" | "request" | "client";
  title: string;
  detail: string;
  href: string;
  severity: "high" | "medium" | "low";
}

export interface TodayItem {
  id: string;
  time: string;
  kind: "meeting" | "task" | "follow-up" | "deadline" | "request";
  title: string;
  meta: string;
}

export interface ActivityItem {
  id: string;
  kind:
    | "email"
    | "prospect"
    | "meeting"
    | "proposal"
    | "won"
    | "requirement"
    | "project"
    | "invoice"
    | "payment"
    | "task";
  text: string;
  entity: string;
  time: string;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
  expenses: number;
  profit: number;
}
