
export type PullRequestStatus =
  | "Draft"
  | "Open"
  | "Merged"
  | "Closed";

export type ValidationStatus =
  | "Passed"
  | "Failed"
  | "Pending";

export interface PullRequest {
  id: string;
  number: number;
  title: string;
  repository: string;
  branch: string;
  status: PullRequestStatus;
  validationStatus: ValidationStatus;
  createdAt: string;
  author: string;
}

export const pullRequests: PullRequest[] = [
  {
    id: "pr-001",
    number: 42,
    title: "Fix stale wallet balance after transactions",
    repository: "payment-service",
    branch: "fix/wallet-balance-consistency",
    status: "Open",
    validationStatus: "Passed",
    createdAt: "20 min ago",
    author: "AI Code Detective",
  },
  {
    id: "pr-002",
    number: 38,
    title: "Handle empty username input",
    repository: "user-service",
    branch: "fix/empty-username-validation",
    status: "Draft",
    validationStatus: "Pending",
    createdAt: "1 hour ago",
    author: "AI Code Detective",
  },
  {
    id: "pr-003",
    number: 35,
    title: "Correct month-end billing period calculation",
    repository: "billing-service",
    branch: "fix/month-end-billing",
    status: "Merged",
    validationStatus: "Passed",
    createdAt: "Yesterday",
    author: "AI Code Detective",
  },
  {
    id: "pr-004",
    number: 31,
    title: "Prevent duplicate notification delivery",
    repository: "notification-service",
    branch: "fix/notification-retry",
    status: "Closed",
    validationStatus: "Failed",
    createdAt: "2 days ago",
    author: "AI Code Detective",
  },
];
