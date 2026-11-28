
import { useState } from "react";
import {
  GitPullRequest,
  GitMerge,
  FileEdit,
} from "lucide-react";

import PullRequestCard from "../components/PullRequestCard";
import { pullRequests } from "../pullRequestData";

function PullRequestsPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Draft", "Open", "Merged", "Closed"];

  const filteredPullRequests =
    selectedFilter === "All"
      ? pullRequests
      : pullRequests.filter(
          (pullRequest) => pullRequest.status === selectedFilter,
        );

  const summary = [
    {
      label: "Total PRs",
      value: pullRequests.length,
      icon: GitPullRequest,
      color: "text-indigo-400",
    },
    {
      label: "Open",
      value: pullRequests.filter((pr) => pr.status === "Open").length,
      icon: GitPullRequest,
      color: "text-emerald-400",
    },
    {
      label: "Merged",
      value: pullRequests.filter((pr) => pr.status === "Merged").length,
      icon: GitMerge,
      color: "text-purple-400",
    },
    {
      label: "Draft",
      value: pullRequests.filter((pr) => pr.status === "Draft").length,
      icon: FileEdit,
      color: "text-gray-400",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">
          Pull Requests
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Review AI-generated fixes and their validation results.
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
          All pull requests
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

      {filteredPullRequests.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredPullRequests.map((pullRequest) => (
            <PullRequestCard
              key={pullRequest.id}
              pullRequest={pullRequest}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/5 bg-[#151821] p-10 text-center">
          <p className="text-sm text-gray-400">
            No pull requests match this filter.
          </p>
        </div>
      )}
    </div>
  );
}

export default PullRequestsPage;
