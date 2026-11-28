
import {
  ArrowLeft,
  Bug,
  Clock3,
  Check,
  Circle,
} from "lucide-react";

import type { Finding } from "../../findings/findingData";
import EvidencePanel from "../components/EvidencePanel";
import RootCausePanel from "../components/RootCausePanel";
import ProposedFixPanel from "../components/ProposedFixPanel";
import ValidationPanel from "../components/ValidationPanel";

interface InvestigationPageProps {
  finding: Finding;
  onBack: () => void;
}

const stages = [
  "Detected",
  "Investigating",
  "Confirmed",
  "Fix proposed",
  "Resolved",
];

const statusIndex: Record<Finding["status"], number> = {
  "Under investigation": 1,
  Confirmed: 2,
  "Fix proposed": 3,
  Resolved: 4,
};

const severityStyles: Record<Finding["severity"], string> = {
  Critical: "bg-red-500/10 text-red-400 border-red-500/20",
  High: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

function InvestigationPage({
  finding,
  onBack,
}: InvestigationPageProps) {
  const currentStage = statusIndex[finding.status];

  return (
    <div>
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to findings
      </button>

      {/* Investigation header */}
      <div className="rounded-xl border border-white/5 bg-[#151821] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Bug size={15} />
            {finding.id}
            <span className="text-gray-700">/</span>
            <span>{finding.category}</span>
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-xs font-medium ${severityStyles[finding.severity]}`}
          >
            {finding.severity} severity
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white">
          {finding.title}
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-400">
          {finding.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-white/5 pt-5 text-xs text-gray-400">
          <span>{finding.repository}</span>

          <span className="flex items-center gap-1.5">
            <Clock3 size={13} />
            Detected {finding.detectedAt}
          </span>

          <span className="rounded-md bg-white/5 px-2.5 py-1 text-gray-300">
            {finding.status}
          </span>
        </div>
      </div>

      {/* Investigation progress */}
      <div className="mt-6 rounded-xl border border-white/5 bg-[#151821] p-6">
        <div>
          <h2 className="font-semibold text-white">
            Investigation progress
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Track the bug from detection through resolution
          </p>
        </div>

        <div className="mt-7 grid grid-cols-5 gap-2">
          {stages.map((stage, index) => {
            const isCompleted = index <= currentStage;

            return (
              <div key={stage} className="min-w-0">
                <div className="flex items-center">
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                      isCompleted
                        ? "border-indigo-400 bg-indigo-500/15 text-indigo-400"
                        : "border-white/10 bg-white/5 text-gray-600"
                    }`}
                  >
                    {index < currentStage ? (
                      <Check size={14} />
                    ) : index === currentStage ? (
                      <div className="h-2 w-2 rounded-full bg-indigo-400" />
                    ) : (
                      <Circle size={13} />
                    )}
                  </div>

                  {index < stages.length - 1 && (
                    <div
                      className={`ml-2 h-px flex-1 ${
                        index < currentStage
                          ? "bg-indigo-400/60"
                          : "bg-white/10"
                      }`}
                    />
                  )}
                </div>

                <p
                  className={`mt-3 text-[10px] sm:text-xs ${
                    isCompleted ? "text-gray-200" : "text-gray-600"
                  }`}
                >
                  {stage}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Investigation sections */}
      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <EvidencePanel evidence={finding.evidence} />
        <RootCausePanel analysis={finding.rootCauseAnalysis} />

        <ProposedFixPanel proposedFix={finding.proposedFix} />

        <ValidationPanel report={finding.validationReport} />
      </div>
    </div>
  );
}

export default InvestigationPage;
