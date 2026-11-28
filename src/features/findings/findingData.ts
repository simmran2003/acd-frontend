
export type FindingStatus =
  | "Under investigation"
  | "Confirmed"
  | "Fix proposed"
  | "Resolved";

export type FindingSeverity =
  | "Critical"
  | "High"
  | "Medium"
  | "Low";

export interface Finding {
  id: string;
  title: string;
  repository: string;
  description: string;
  severity: FindingSeverity;
  status: FindingStatus;
  detectedAt: string;
  category: string;
}

export const findings: Finding[] = [
  {
    id: "BUG-001",
    title: "Wallet balance inconsistency",
    repository: "payment-service",
    description:
      "A wallet balance read immediately after a transaction may return stale data from a replica.",
    severity: "Critical",
    status: "Confirmed",
    detectedAt: "12 min ago",
    category: "Data consistency",
  },
  {
    id: "BUG-002",
    title: "Empty username not handled",
    repository: "user-service",
    description:
      "Submitting an empty username causes an unexpected application error.",
    severity: "High",
    status: "Under investigation",
    detectedAt: "35 min ago",
    category: "Input handling",
  },
  {
    id: "BUG-003",
    title: "Month-end billing calculation",
    repository: "billing-service",
    description:
      "Invoices generated on the last day of the month use an incorrect billing period.",
    severity: "Medium",
    status: "Fix proposed",
    detectedAt: "2 hours ago",
    category: "Date calculation",
  },
  {
    id: "BUG-004",
    title: "Notification retry duplication",
    repository: "notification-service",
    description:
      "Retrying a failed notification can result in duplicate delivery.",
    severity: "Medium",
    status: "Resolved",
    detectedAt: "Yesterday",
    category: "Retry handling",
  },
];
