
import { ArrowUpRight, Bug } from "lucide-react";

import type {
  FindingSeverity,
  FindingStatus,
} from "../findings/findingData";

interface FindingCardProps {
  id: string;
  title: string;
  repository: string;
  description: string;
  severity: FindingSeverity;
  status: FindingStatus;
  time: string;
  onView: (findingId: string) => void;
}

const severityStyles: Record<FindingSeverity, string> = {
  Critical: "bg-red-500/10 text-red-400",
  High: "bg-orange-500/10 text-orange-400",
  Medium: "bg-amber-500/10 text-amber-400",
  Low: "bg-blue-500/10 text-blue-400",
};

const statusStyles: Record<FindingStatus, string> = {
  Confirmed: "bg-emerald-500/10 text-emerald-400",
  "Under investigation": "bg-indigo-500/10 text-indigo-400",
  "Fix proposed": "bg-purple-500/10 text-purple-400",
  Resolved: "bg-gray-500/10 text-gray-400",
};

function FindingCard({
  id,
  title,
  repository,
  description,
  severity,
  status,
  time,
  onView,
}: FindingCardProps) {
  return (
    <div className="flex items-start gap-4 border-b border-white/5 py-4 last:border-0">
      <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
        <Bug size={17} className="text-red-400" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-medium text-white">{title}</h3>

          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${severityStyles[severity]}`}
          >
            {severity}
          </span>
        </div>

        <p className="mt-1 text-xs text-gray-400">{description}</p>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
          <span>{repository}</span>
          <span>·</span>
          <span>{time}</span>

          <span
            className={`rounded-md px-2 py-0.5 ${statusStyles[status]}`}
          >
            {status}
          </span>
        </div>
      </div>

      <button
        onClick={() => onView(id)}
        aria-label={`View finding: ${title}`}
        className="mt-1 text-gray-500 transition-colors hover:text-white"
      >
        <ArrowUpRight size={17} />
      </button>
    </div>
  );
}

export default FindingCard;
