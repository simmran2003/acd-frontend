
import {
  GitBranch,
  Lightbulb,
  AlertCircle,
  Gauge,
} from "lucide-react";

import type { RootCauseAnalysis } from "../../findings/findingData";

interface RootCausePanelProps {
  analysis?: RootCauseAnalysis;
}

const confidenceStyles = {
  Low: "text-amber-400 bg-amber-400/10",
  Medium: "text-blue-400 bg-blue-400/10",
  High: "text-emerald-400 bg-emerald-400/10",
};

function RootCausePanel({ analysis }: RootCausePanelProps) {
  if (!analysis) {
    return (
      <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
        <h2 className="font-semibold text-white">
          Root cause analysis
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Root cause analysis has not been generated yet.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Lightbulb size={17} className="text-indigo-400" />
          <h2 className="font-semibold text-white">
            Root cause analysis
          </h2>
        </div>

        <span
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${confidenceStyles[analysis.confidence]}`}
        >
          <Gauge size={13} />
          {analysis.confidence} confidence
        </span>
      </div>

      {/* Root cause summary */}
      <div className="mt-5 rounded-lg border border-indigo-400/10 bg-indigo-400/5 p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-indigo-300">
          Identified root cause
        </p>

        <p className="mt-2 text-sm leading-relaxed text-gray-300">
          {analysis.summary}
        </p>
      </div>

      {/* Execution flow */}
      <div className="mt-6">
        <div className="flex items-center gap-2">
          <GitBranch size={16} className="text-gray-400" />
          <h3 className="text-sm font-medium text-gray-200">
            Execution flow
          </h3>
        </div>

        <div className="mt-4 space-y-3">
          {analysis.executionFlow.map((step, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-xs text-gray-400">
                  {index + 1}
                </span>

                {index < analysis.executionFlow.length - 1 && (
                  <div className="mt-1 h-5 w-px bg-white/10" />
                )}
              </div>

              <p className="pt-1 text-sm leading-relaxed text-gray-400">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contributing factors */}
      <div className="mt-6 border-t border-white/5 pt-5">
        <div className="flex items-center gap-2">
          <AlertCircle size={16} className="text-amber-400" />
          <h3 className="text-sm font-medium text-gray-200">
            Contributing factors
          </h3>
        </div>

        <ul className="mt-3 space-y-2">
          {analysis.contributingFactors.map((factor, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm leading-relaxed text-gray-400"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-500" />
              {factor}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default RootCausePanel;
