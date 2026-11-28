
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  GitPullRequest,
  Plus,
  Minus,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import type { ProposedFix } from "../../findings/findingData";

interface ProposedFixPanelProps {
  proposedFix?: ProposedFix;
}

const reviewStatusStyles = {
  "Awaiting review": "bg-amber-400/10 text-amber-400",
  Approved: "bg-emerald-400/10 text-emerald-400",
  Rejected: "bg-red-400/10 text-red-400",
};

function ProposedFixPanel({ proposedFix }: ProposedFixPanelProps) {
  const [expandedFile, setExpandedFile] = useState<string | null>(
    proposedFix?.filesChanged[0]?.path ?? null,
  );

  if (!proposedFix) {
    return (
      <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
        <h2 className="font-semibold text-white">Proposed fix</h2>
        <p className="mt-2 text-sm text-gray-500">
          No fix has been generated for this finding yet.
        </p>
      </section>
    );
  }

  const totalAdditions = proposedFix.filesChanged.reduce(
    (total, file) => total + file.additions,
    0,
  );

  const totalDeletions = proposedFix.filesChanged.reduce(
    (total, file) => total + file.deletions,
    0,
  );

  return (
    <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GitPullRequest size={17} className="text-indigo-400" />
          <h2 className="font-semibold text-white">Proposed fix</h2>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${reviewStatusStyles[proposedFix.reviewStatus]}`}
        >
          {proposedFix.reviewStatus}
        </span>
      </div>

      {/* Explanation */}
      <div className="mt-5 rounded-lg border border-white/5 bg-[#0D0F14] p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
          AI fix explanation
        </p>

        <p className="mt-2 text-sm leading-relaxed text-gray-300">
          {proposedFix.explanation}
        </p>
      </div>

      {/* Change summary */}
      <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-gray-400">
        <span>{proposedFix.filesChanged.length} file(s) changed</span>

        <span className="flex items-center gap-1 text-emerald-400">
          <Plus size={13} />
          {totalAdditions} additions
        </span>

        <span className="flex items-center gap-1 text-red-400">
          <Minus size={13} />
          {totalDeletions} deletions
        </span>
      </div>

      {/* Changed files */}
      <div className="mt-5 space-y-3">
        {proposedFix.filesChanged.map((file) => {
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
                className="flex w-full flex-wrap items-center justify-between gap-3 p-3 text-left transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {isExpanded ? (
                    <ChevronDown size={15} className="text-gray-500" />
                  ) : (
                    <ChevronRight size={15} className="text-gray-500" />
                  )}

                  <FileCode2 size={15} className="shrink-0 text-gray-500" />

                  <span className="truncate font-mono text-xs text-gray-300">
                    {file.path}
                  </span>
                </div>

                <span className="flex shrink-0 items-center gap-2 text-[10px]">
                  <span className="text-emerald-400">+{file.additions}</span>
                  <span className="text-red-400">-{file.deletions}</span>
                </span>
              </button>

              {isExpanded && (
                <div className="overflow-x-auto border-t border-white/5">
                  <table className="w-full border-collapse font-mono text-xs">
                    <tbody>
                      {file.diff.map((line, index) => {
                        const isAdded = line.type === "added";
                        const isRemoved = line.type === "removed";

                        return (
                          <tr
                            key={index}
                            className={
                              isAdded
                                ? "bg-emerald-500/10"
                                : isRemoved
                                  ? "bg-red-500/10"
                                  : ""
                            }
                          >
                            <td className="w-10 select-none px-2 py-1 text-right text-gray-600">
                              {line.oldLineNumber ?? ""}
                            </td>

                            <td className="w-10 select-none px-2 py-1 text-right text-gray-600">
                              {line.newLineNumber ?? ""}
                            </td>

                            <td
                              className={`w-6 select-none px-1 py-1 text-center ${
                                isAdded
                                  ? "text-emerald-400"
                                  : isRemoved
                                    ? "text-red-400"
                                    : "text-gray-600"
                              }`}
                            >
                              {isAdded ? "+" : isRemoved ? "-" : " "}
                            </td>

                            <td
                              className={`whitespace-pre px-3 py-1 ${
                                isAdded
                                  ? "text-emerald-300"
                                  : isRemoved
                                    ? "text-red-300"
                                    : "text-gray-400"
                              }`}
                            >
                              {line.content}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Review status information */}
      <div className="mt-5 flex items-center gap-2 border-t border-white/5 pt-4 text-xs text-gray-500">
        {proposedFix.reviewStatus === "Awaiting review" ? (
          <>
            <Clock3 size={14} />
            This fix is waiting for human review.
          </>
        ) : proposedFix.reviewStatus === "Approved" ? (
          <>
            <CheckCircle2 size={14} className="text-emerald-400" />
            This fix has been approved.
          </>
        ) : (
          <>
            <XCircle size={14} className="text-red-400" />
            This fix has been rejected.
          </>
        )}
      </div>
    </section>
  );
}

export default ProposedFixPanel;
