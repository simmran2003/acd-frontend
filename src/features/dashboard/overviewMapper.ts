
import type { LucideIcon } from "lucide-react";
import {
  FolderGit2,
  ScanSearch,
  Bug,
  GitPullRequest,
} from "lucide-react";

import type {
  FindingSeverity,
  FindingStatus,
} from "../findings/findingData";
import type { OverviewResponse } from "../../services/api";

interface DashboardMetric {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
}

export function mapOverviewMetrics(
  overview: OverviewResponse,
): DashboardMetric[] {
  const { metrics } = overview;

  return [
    {
      title: "Repositories",
      value: String(metrics.total_repositories),
      description: `+${metrics.repositories_added_this_month} added this month`,
      icon: FolderGit2,
      iconColor: "text-indigo-400",
    },
    {
      title: "Active scans",
      value: String(metrics.active_scans),
      description: "Across your repositories",
      icon: ScanSearch,
      iconColor: "text-blue-400",
    },
    {
      title: "Confirmed bugs",
      value: String(metrics.confirmed_bugs),
      description: "Requires attention",
      icon: Bug,
      iconColor: "text-amber-400",
    },
    {
      title: "Fixes merged",
      value: String(metrics.fixes_merged),
      description: "Successfully resolved",
      icon: GitPullRequest,
      iconColor: "text-emerald-400",
    },
  ];
}

function mapSeverity(value: string): FindingSeverity {
  const normalized = value.toLowerCase();

  switch (normalized) {
    case "critical":
      return "Critical";
    case "high":
      return "High";
    case "medium":
      return "Medium";
    case "low":
      return "Low";
    default:
      return "Low";
  }
}

function mapStatus(value: string): FindingStatus {
  const normalized = value.toLowerCase();

  switch (normalized) {
    case "confirmed":
      return "Confirmed";
    case "under investigation":
      return "Under investigation";
    case "fix proposed":
      return "Fix proposed";
    case "resolved":
      return "Resolved";
    default:
      return "Under investigation";
  }
}

function formatRelativeTime(dateString: string): string {
  const timestamp = new Date(dateString).getTime();

  if (Number.isNaN(timestamp)) {
    return "Unknown";
  }

  const difference = Math.max(0, Date.now() - timestamp);
  const minutes = Math.floor(difference / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} hours ago`;

  const days = Math.floor(hours / 24);

  return `${days} days ago`;
}

export function mapRecentFindings(overview: OverviewResponse) {
  return overview.recent_findings.map((finding) => ({
    id: finding.id,
    title: finding.title,
    repository: finding.repository,
    description: finding.description,
    severity: mapSeverity(finding.severity),
    status: mapStatus(finding.status),
    time: formatRelativeTime(finding.detected_at),
  }));
}
