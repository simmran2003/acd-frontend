
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  CheckCircle2,
  XCircle,
  ListChecks,
} from "lucide-react";

import type { FindingEvidence } from "../../findings/findingData";

interface EvidencePanelProps {
  evidence?: FindingEvidence;
}

function EvidencePanel({ evidence }: EvidencePanelProps) {
  const [expandedFile, setExpandedFile] = useState<string | null>(
    evidence?.affectedFiles[0]?.path ?? null,
  );

  if (!evidence) {
    return (
      <div className="rounded-xl border border-white/5 bg-[#151821] p-5">
        <h2 className="font-semibold text-white">Evidence</h2>
        <p className="mt-2 text-sm text-gray-500">
          Evidence has not been collected for this finding yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Reproduction steps */}
      <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
        <div className="flex items-center gap-2">
          <ListChecks size={17} className="text-indigo-400" />
          <h2 className="font-semibold text-white">Reproduction steps</h2>
        </div>

        <div className="mt-5 space-y-4">
          {evidence.reproductionSteps.map((step, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs text-gray-400">
                {index + 1}
              </span>

              <p className="pt-1 text-sm leading-relaxed text-gray-300">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Affected source files */}
      <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
        <div className="flex items-center gap-2">
          <FileCode2 size={17} className="text-indigo-400" />
          <h2 className="font-semibold text-white">Affected source files</h2>
        </div>

        <div className="mt-5 space-y-3">
          {evidence.affectedFiles.map((file) => {
            const isExpanded = expandedFile === file.path;

            return (
              <div
                key={file.path}
                className="overflow-hidden rounded-lg border border-white/5 bg-[#0D0F14]"
              >
                <button
                  onClick={() =>
                    setExpandedFile(isExpanded ? null : file.path)
                  }
                  className="flex w-full items-center justify-between gap-3 p-3 text-left"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    {isExpanded ? (
                      <ChevronDown size={15} className="text-gray-500" />
                    ) : (
                      <ChevronRight size={15} className="text-gray-500" />
                    )}

                    <span className="truncate font-mono text-xs text-gray-300">
                      {file.path}
                    </span>
                  </div>

                  <span className="shrink-0 text-[10px] text-gray-500">
                    Lines {file.startLine}-{file.endLine}
                  </span>
                </button>

                {isExpanded && (
                  <pre className="overflow-x-auto border-t border-white/5 p-4 text-xs leading-6 text-gray-300">
                    <code>{file.snippet}</code>
                  </pre>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Test evidence */}
      <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={17} className="text-indigo-400" />
          <h2 className="font-semibold text-white">Test evidence</h2>
        </div>

        <div className="mt-5 space-y-3">
          {evidence.testEvidence.map((test) => (
            <div
              key={test.testName}
              className="rounded-lg border border-white/5 bg-[#0D0F14] p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="font-mono text-xs leading-relaxed text-gray-300">
                  {test.testName}
                </p>

                <span
                  className={`flex items-center gap-1.5 text-xs ${
                    test.result === "Failing"
                      ? "text-red-400"
                      : "text-emerald-400"
                  }`}
                >
                  {test.result === "Failing" ? (
                    <XCircle size={13} />
                  ) : (
                    <CheckCircle2 size={13} />
                  )}
                  {test.result}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500">
                    Expected
                  </p>
                  <p className="mt-1 text-sm text-emerald-400">
                    {test.expected}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500">
                    Actual
                  </p>
                  <p className="mt-1 text-sm text-red-400">
                    {test.actual}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default EvidencePanel;
