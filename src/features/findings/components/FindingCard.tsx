
import { ArrowUpRight, Bug } from "lucide-react";

import type {
  Finding,
  FindingSeverity,
  FindingStatus,
} from "../findingData";

interface FindingCardProps {
  finding: Finding;
  onInvestigate: (findingId: string) => void;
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

function FindingCard({ finding, onInvestigate }: FindingCardProps) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#151821] p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
            <Bug size={17} className="text-red-400" />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white">
              {finding.title}
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              {finding.description}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-medium ${severityStyles[finding.severity]}`}
        >
          {finding.severity}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-gray-500">
        <span>{finding.id}</span>
        <span>{finding.repository}</span>
        <span>{finding.category}</span>

        <span
          className={`rounded-md px-2 py-1 ${statusStyles[finding.status]}`}
        >
          {finding.status}
        </span>
      </div>

      <div className="mt-4 flex justify-end border-t border-white/5 pt-3">
        <button
          onClick={() => onInvestigate(finding.id)}
          aria-label={`Investigate finding ${finding.id}`}
          className="flex items-center gap-1 text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
        >
          Investigate
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default FindingCard;
