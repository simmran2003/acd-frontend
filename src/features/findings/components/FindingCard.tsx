import {
  Clock3,
  ArrowUpRight,
  CheckCircle2,
  Search,
  GitPullRequest,
} from "lucide-react";

import type { Finding } from "../findingData";

interface FindingCardProps {
  finding: Finding;
}

const statusConfig = {
  "Under investigation": {
    icon: Search,
    className: "bg-blue-500/10 text-blue-400",
  },
  Confirmed: {
    icon: CheckCircle2,
    className: "bg-amber-500/10 text-amber-400",
  },
  "Fix proposed": {
    icon: GitPullRequest,
    className: "bg-indigo-500/10 text-indigo-400",
  },
  Resolved: {
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-400",
  },
};

const severityConfig = {
  Critical: "text-red-400",
  High: "text-orange-400",
  Medium: "text-amber-400",
  Low: "text-gray-400",
};

function FindingCard({ finding }: FindingCardProps) {
  const status = statusConfig[finding.status];
  const StatusIcon = status.icon;

  return (
    <div className="rounded-xl border border-white/5 bg-[#151821] p-5 transition-colors hover:border-white/10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500">
              {finding.id}
            </span>

            <span className={`text-xs font-medium ${severityConfig[finding.severity]}`}>
              {finding.severity}
            </span>

            <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-gray-400">
              {finding.category}
            </span>
          </div>

          <h3 className="font-medium text-white">
            {finding.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-400">
            {finding.description}
          </p>

          <p className="mt-3 text-xs text-gray-500">
            {finding.repository}
          </p>
        </div>

        <span
          className={`flex shrink-0 items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-xs ${status.className}`}
        >
          <StatusIcon size={13} />
          {finding.status}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock3 size={13} />
          {finding.detectedAt}
        </div>

        <button
          className="flex items-center gap-1 text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          aria-label={`View finding ${finding.id}`}
        >
          Investigate
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default FindingCard;
