
import {
  CheckCircle2,
  XCircle,
  Clock3,
  FlaskConical,
  MinusCircle,
  ArrowRight,
} from "lucide-react";

import type { ValidationReport } from "../../findings/findingData";

interface ValidationPanelProps {
  report?: ValidationReport;
}

const statusStyles = {
  Passed: "bg-emerald-400/10 text-emerald-400",
  Failed: "bg-red-400/10 text-red-400",
  Pending: "bg-amber-400/10 text-amber-400",
};

function ValidationPanel({ report }: ValidationPanelProps) {
  if (!report) {
    return (
      <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
        <h2 className="font-semibold text-white">Validation</h2>

        <p className="mt-2 text-sm text-gray-500">
          Validation has not been performed for this finding yet.
        </p>
      </section>
    );
  }

  const passedTests = report.tests.filter(
    (test) => test.result === "Passed",
  ).length;

  const failedTests = report.tests.filter(
    (test) => test.result === "Failed",
  ).length;

  const skippedTests = report.tests.filter(
    (test) => test.result === "Skipped",
  ).length;

  return (
    <section className="rounded-xl border border-white/5 bg-[#151821] p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FlaskConical size={17} className="text-indigo-400" />
          <h2 className="font-semibold text-white">Validation</h2>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[report.status]}`}
        >
          {report.status}
        </span>
      </div>

      {/* Summary */}
      <p className="mt-4 text-sm leading-relaxed text-gray-400">
        {report.summary}
      </p>

      {/* Test statistics */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-white/5 bg-[#0D0F14] p-3">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 size={14} />
            <span className="text-xs">Passed</span>
          </div>
          <p className="mt-2 text-xl font-semibold text-white">
            {passedTests}
          </p>
        </div>

        <div className="rounded-lg border border-white/5 bg-[#0D0F14] p-3">
          <div className="flex items-center gap-1.5 text-red-400">
            <XCircle size={14} />
            <span className="text-xs">Failed</span>
          </div>
          <p className="mt-2 text-xl font-semibold text-white">
            {failedTests}
          </p>
        </div>

        <div className="rounded-lg border border-white/5 bg-[#0D0F14] p-3">
          <div className="flex items-center gap-1.5 text-gray-400">
            <MinusCircle size={14} />
            <span className="text-xs">Skipped</span>
          </div>
          <p className="mt-2 text-xl font-semibold text-white">
            {skippedTests}
          </p>
        </div>
      </div>

      {/* Test results */}
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-200">
          Test execution results
        </h3>

        <div className="mt-3 space-y-2">
          {report.tests.map((test) => (
            <div
              key={test.testName}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/5 bg-[#0D0F14] p-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                {test.result === "Passed" ? (
                  <CheckCircle2 size={15} className="shrink-0 text-emerald-400" />
                ) : test.result === "Failed" ? (
                  <XCircle size={15} className="shrink-0 text-red-400" />
                ) : (
                  <MinusCircle size={15} className="shrink-0 text-gray-500" />
                )}

                <span className="break-all text-xs text-gray-300">
                  {test.testName}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-3 text-xs">
                <span className="text-gray-500">{test.duration}</span>
                <span
                  className={
                    test.result === "Passed"
                      ? "text-emerald-400"
                      : test.result === "Failed"
                        ? "text-red-400"
                        : "text-gray-500"
                  }
                >
                  {test.result}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Before and after */}
      <div className="mt-6 border-t border-white/5 pt-5">
        <h3 className="text-sm font-medium text-gray-200">
          Behavior comparison
        </h3>

        <div className="mt-4 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-lg border border-red-500/10 bg-red-500/5 p-4">
            <p className="text-[10px] font-medium uppercase tracking-wider text-red-400">
              Before fix
            </p>
            <p className="mt-2 text-sm text-gray-300">
              {report.beforeFix}
            </p>
          </div>

          <ArrowRight
            size={18}
            className="hidden text-gray-600 sm:block"
          />

          <div className="rounded-lg border border-emerald-500/10 bg-emerald-500/5 p-4">
            <p className="text-[10px] font-medium uppercase tracking-wider text-emerald-400">
              After fix
            </p>
            <p className="mt-2 text-sm text-gray-300">
              {report.afterFix}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-white/5 pt-4 text-xs text-gray-500">
        <Clock3 size={13} />
        Validation results are based on the recorded test execution.
      </div>
    </section>
  );
}

export default ValidationPanel;
