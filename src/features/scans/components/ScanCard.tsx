
import {
  GitBranch,
  Clock3,
  Bug,
  ArrowUpRight,
  CheckCircle2,
  LoaderCircle,
  XCircle,
  Clock,
} from "lucide-react";

import type { Scan } from "../scanData";

interface ScanCardProps {
  scan: Scan;
}

const statusConfig = {
  Completed: {
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-400",
  },
  Running: {
    icon: LoaderCircle,
    className: "bg-blue-500/10 text-blue-400",
  },
  Failed: {
    icon: XCircle,
    className: "bg-red-500/10 text-red-400",
  },
  Queued: {
    icon: Clock,
    className: "bg-amber-500/10 text-amber-400",
  },
};

function ScanCard({ scan }: ScanCardProps) {
  const status = statusConfig[scan.status];
  const StatusIcon = status.icon;

  return (
    <div className="rounded-xl border border-white/5 bg-[#151821] p-5 transition-colors hover:border-white/10">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-medium text-white">{scan.repository}</h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
            <GitBranch size={13} />
            <span>{scan.branch}</span>
          </div>
        </div>

        <span
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${status.className}`}
        >
          <StatusIcon
            size={13}
            className={scan.status === "Running" ? "animate-spin" : ""}
          />
          {scan.status}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
        <div>
          <p className="text-xs text-gray-500">Started</p>
          <p className="mt-1 text-sm text-gray-300">{scan.startedAt}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Duration</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-300">
            <Clock3 size={13} className="text-gray-500" />
            {scan.duration}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Bug size={15} />
          <span>{scan.findingsCount} findings</span>
        </div>

        <button
          className="flex items-center gap-1 text-xs text-indigo-400 transition-colors hover:text-indigo-300"
          aria-label={`View scan ${scan.id}`}
        >
          View details
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default ScanCard;
