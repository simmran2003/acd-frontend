
export interface Repository {
  id: string;
  name: string;
  description: string;
  language: string;
  languageColor: string;
  status: "Healthy" | "Needs attention" | "Investigating";
  lastScanned: string;
  bugCount: number;
  branch: string;
}

export const repositories: Repository[] = [
  {
    id: "repo-1",
    name: "payment-service",
    description: "Handles wallet transactions and payment processing.",
    language: "Python",
    languageColor: "#3572A5",
    status: "Needs attention",
    lastScanned: "12 min ago",
    bugCount: 4,
    branch: "main",
  },
  {
    id: "repo-2",
    name: "user-service",
    description: "Manages user profiles, registration and authentication.",
    language: "Java",
    languageColor: "#B07219",
    status: "Investigating",
    lastScanned: "35 min ago",
    bugCount: 2,
    branch: "main",
  },
  {
    id: "repo-3",
    name: "billing-service",
    description: "Responsible for invoices and subscription billing.",
    language: "Java",
    languageColor: "#B07219",
    status: "Healthy",
    lastScanned: "2 hours ago",
    bugCount: 0,
    branch: "develop",
  },
  {
    id: "repo-4",
    name: "notification-service",
    description: "Processes email and application notifications.",
    language: "Python",
    languageColor: "#3572A5",
    status: "Healthy",
    lastScanned: "Yesterday",
    bugCount: 0,
    branch: "main",
  },
];
