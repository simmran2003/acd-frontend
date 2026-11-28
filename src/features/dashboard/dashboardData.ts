import { findings } from "../findings/findingData";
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

export const recentFindings = findings.slice(0, 3).map((finding) => ({
  id: finding.id,
  title: finding.title,
  repository: finding.repository,
  description: finding.description,
  severity: finding.severity,
  status: finding.status,
  time: finding.detectedAt,
}));