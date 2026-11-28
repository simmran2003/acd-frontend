
import {
  GitBranch,
  Clock3,
  Bug,
  ArrowUpRight,
} from "lucide-react";

import type { Repository } from "../repositoryData";

interface RepositoryCardProps {
  repository: Repository;
}

const statusStyles = {
  Healthy: "bg-emerald-500/10 text-emerald-400",
  "Needs attention": "bg-amber-500/10 text-amber-400",
  Investigating: "bg-indigo-500/10 text-indigo-400",
};

function RepositoryCard({ repository }: RepositoryCardProps) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#151821] p-5 transition-colors hover:border-white/10">
      {/* Repository name and status */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">
            {repository.name}
          </h3>

          <p className="mt-2 text-xs leading-5 text-gray-400">
            {repository.description}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-medium ${statusStyles[repository.status]}`}
        >
          {repository.status}
        </span>
      </div>

      {/* Repository metadata */}
      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/5 pt-4">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: repository.languageColor }}
          />
          <span className="text-xs text-gray-400">
            {repository.language}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <GitBranch size={14} className="text-gray-500" />
          <span className="text-xs text-gray-400">
            {repository.branch}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Bug size={14} className="text-gray-500" />
          <span className="text-xs text-gray-400">
            {repository.bugCount} findings
          </span>
        </div>
      </div>

      {/* Last scan and action */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Clock3 size={13} className="text-gray-500" />
          <span className="text-xs text-gray-500">
            Last scanned {repository.lastScanned}
          </span>
        </div>

        <button
          aria-label={`View ${repository.name}`}
          className="text-gray-500 transition-colors hover:text-white"
        >
          <ArrowUpRight size={17} />
        </button>
      </div>
    </div>
  );
}

export default RepositoryCard;
