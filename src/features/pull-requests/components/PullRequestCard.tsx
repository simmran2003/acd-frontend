
import {
  GitPullRequest,
  GitBranch,
  Clock3,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import type { PullRequest } from "../pullRequestData";

interface PullRequestCardProps {
  pullRequest: PullRequest;
}

const statusConfig = {
  Draft: {
    className: "bg-gray-500/10 text-gray-400",
  },
  Open: {
    className: "bg-emerald-500/10 text-emerald-400",
  },
  Merged: {
    className: "bg-purple-500/10 text-purple-400",
  },
  Closed: {
    className: "bg-red-500/10 text-red-400",
  },
};

const validationConfig = {
  Passed: {
    icon: CheckCircle2,
    className: "text-emerald-400",
  },
  Failed: {
    icon: XCircle,
    className: "text-red-400",
  },
  Pending: {
    icon: Clock,
    className: "text-amber-400",
  },
};

function PullRequestCard({ pullRequest }: PullRequestCardProps) {
  const status = statusConfig[pullRequest.status];
  const validation = validationConfig[pullRequest.validationStatus];

  const ValidationIcon = validation.icon;

  return (
    <div className="rounded-xl border border-white/5 bg-[#151821] p-5 transition-colors hover:border-white/10">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
            <GitPullRequest size={18} />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-gray-500">
              #{pullRequest.number} · {pullRequest.repository}
            </p>

            <h3 className="mt-1 font-medium text-white">
              {pullRequest.title}
            </h3>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${status.className}`}
        >
          {pullRequest.status}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/5 pt-4 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <GitBranch size={13} />
          <span>{pullRequest.branch}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <Clock3 size={13} />
          <span>{pullRequest.createdAt}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
        <div className={`flex items-center gap-1.5 text-xs ${validation.className}`}>
          <ValidationIcon size={14} />
          <span>Validation {pullRequest.validationStatus.toLowerCase()}</span>
        </div>

        <button
          className="flex items-center gap-1 text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          aria-label={`View pull request ${pullRequest.number}`}
        >
          View details
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default PullRequestCard;
