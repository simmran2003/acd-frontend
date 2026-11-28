
export const metrics = [
  {
    title: "Repositories",
    value: "12",
    description: "+2 added this month",
    iconName: "FolderGit2",
    iconColor: "text-indigo-400",
  },
  {
    title: "Active scans",
    value: "08",
    description: "Across your repositories",
    iconName: "ScanSearch",
    iconColor: "text-blue-400",
  },
  {
    title: "Confirmed bugs",
    value: "34",
    description: "Requires attention",
    iconName: "Bug",
    iconColor: "text-amber-400",
  },
  {
    title: "Fixes merged",
    value: "06",
    description: "Successfully resolved",
    iconName: "GitPullRequest",
    iconColor: "text-emerald-400",
  },
];

export const recentFindings = [
  {
    title: "Wallet balance inconsistency",
    repository: "payment-service",
    description:
      "Balance displayed before the latest transaction is reflected in the read replica.",
    severity: "Critical" as const,
    status: "Confirmed" as const,
    time: "12 min ago",
  },
  {
    title: "Empty input not handled",
    repository: "user-service",
    description:
      "Submitting an empty username causes an unexpected application error.",
    severity: "High" as const,
    status: "Under investigation" as const,
    time: "35 min ago",
  },
  {
    title: "Month-end date calculation",
    repository: "billing-service",
    description:
      "Invoices generated on the last day of the month use an incorrect billing period.",
    severity: "Medium" as const,
    status: "Fix proposed" as const,
    time: "2 hours ago",
  },
];
