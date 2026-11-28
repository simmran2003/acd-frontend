
export type ScanStatus =
  | "Completed"
  | "Running"
  | "Failed"
  | "Queued";

export interface Scan {
  id: string;
  repository: string;
  branch: string;
  status: ScanStatus;
  startedAt: string;
  duration: string;
  findingsCount: number;
}

export const scans: Scan[] = [
  {
    id: "scan-001",
    repository: "payment-service",
    branch: "main",
    status: "Completed",
    startedAt: "12 min ago",
    duration: "2m 34s",
    findingsCount: 4,
  },
  {
    id: "scan-002",
    repository: "user-service",
    branch: "main",
    status: "Running",
    startedAt: "5 min ago",
    duration: "In progress",
    findingsCount: 2,
  },
  {
    id: "scan-003",
    repository: "billing-service",
    branch: "develop",
    status: "Completed",
    startedAt: "2 hours ago",
    duration: "1m 48s",
    findingsCount: 1,
  },
  {
    id: "scan-004",
    repository: "notification-service",
    branch: "main",
    status: "Failed",
    startedAt: "Yesterday",
    duration: "45s",
    findingsCount: 0,
  },
];
