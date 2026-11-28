
import { useState } from "react";
import { Bug, CheckCircle2, Search, GitPullRequest } from "lucide-react";

import FindingCard from "../components/FindingCard";
import { findings } from "../findingData";

interface FindingsPageProps {
  onInvestigate: (findingId: string) => void;
}

function FindingsPage({ onInvestigate }: FindingsPageProps) {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = [
    "All",
    "Under investigation",
    "Confirmed",
    "Fix proposed",
    "Resolved",
  ];

  const filteredFindings =
    selectedFilter === "All"
      ? findings
      : findings.filter((finding) => finding.status === selectedFilter);

  const summary = [
    {
      label: "Total findings",
      value: findings.length,
      icon: Bug,
      color: "text-indigo-400",
    },
    {
      label: "Under investigation",
      value: findings.filter((f) => f.status === "Under investigation").length,
      icon: Search,
      color: "text-blue-400",
    },
    {
      label: "Confirmed",
      value: findings.filter((f) => f.status === "Confirmed").length,
      icon: CheckCircle2,
      color: "text-amber-400",
    },
    {
      label: "Fix proposed",
      value: findings.filter((f) => f.status === "Fix proposed").length,
      icon: GitPullRequest,
      color: "text-indigo-400",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Findings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review functional issues identified across your repositories.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-white/5 bg-[#151821] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{item.label}</p>
                <Icon size={19} className={item.color} />
              </div>

              <p className="mt-4 text-3xl font-semibold text-white">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mb-5">
        <h2 className="mb-4 text-base font-semibold text-white">
          All findings
        </h2>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                selectedFilter === filter
                  ? "bg-indigo-500/15 text-indigo-400"
                  : "text-gray-500 hover:bg-white/[0.04] hover:text-gray-300"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredFindings.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredFindings.map((finding) => (
                <FindingCard
                    key={finding.id}
                    finding={finding}
                    onInvestigate={onInvestigate}
                />
                ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/5 bg-[#151821] p-10 text-center">
          <p className="text-sm text-gray-400">
            No findings match this filter.
          </p>
        </div>
      )}
    </div>
  );
}

export default FindingsPage;
