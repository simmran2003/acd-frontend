
import { useState } from "react";
import { Search, Plus, GitBranch } from "lucide-react";

import { repositories } from "../repositoryData";
import RepositoryCard from "../components/RepositoryCard";

function RepositoriesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRepositories = repositories.filter((repository) =>
    repository.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Repositories
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage and investigate your connected codebases.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400">
          <Plus size={17} />
          Add repository
        </button>
      </div>

      {/* Repository summary */}
      <div className="mt-8 flex items-center gap-3 rounded-xl border border-white/5 bg-[#151821] p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10">
          <GitBranch size={19} className="text-indigo-400" />
        </div>

        <div>
          <p className="text-sm font-semibold text-white">
            {repositories.length} repositories
          </p>
          <p className="text-xs text-gray-500">
            Across your connected codebases
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mt-6">
        <div className="flex max-w-md items-center gap-3 rounded-lg border border-white/5 bg-[#151821] px-3 py-2.5">
          <Search size={17} className="text-gray-500" />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search repositories..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
          />
        </div>
      </div>

      {/* Repository cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filteredRepositories.map((repository) => (
          <RepositoryCard
            key={repository.id}
            repository={repository}
          />
        ))}
      </div>

      {filteredRepositories.length === 0 && (
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-400">
            No repositories found.
          </p>
        </div>
      )}
    </div>
  );
}

export default RepositoriesPage;
