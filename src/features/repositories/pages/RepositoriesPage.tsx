
import { useEffect, useState } from "react";
import { Search, Plus, GitBranch } from "lucide-react";

import { getRepositories } from "../../../services/api";
import type { Repository } from "../repositoryData";
import RepositoryCard from "../components/RepositoryCard";

function RepositoriesPage() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function fetchRepositories() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getRepositories();

        if (isMounted) {
          setRepositories(response.repositories);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load repositories. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchRepositories();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const filteredRepositories = repositories.filter((repository) =>
    repository.name.toLowerCase().includes(searchQuery.toLowerCase()),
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
            {isLoading ? "Loading repositories..." : `${repositories.length} repositories`}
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

      {/* Loading state */}
      {isLoading && (
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-400">
            Loading repositories from API...
          </p>
        </div>
      )}

      {/* Error state */}
      {!isLoading && error && (
        <div className="mt-10 text-center">
          <p className="text-sm text-red-400">{error}</p>

          <button
            onClick={() => setRetryCount((count) => count + 1)}
            className="mt-3 rounded-lg bg-indigo-500 px-4 py-2 text-sm text-white hover:bg-indigo-400"
          >
            Retry
          </button>
        </div>
      )}

      {/* Repository cards */}
      {!isLoading && !error && (
        <>
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredRepositories.map((repository) => (
              <RepositoryCard
                key={repository.id}
                repository={repository}
              />
            ))}
          </div>

          {repositories.length === 0 && (
            <div className="mt-10 text-center">
              <p className="text-sm text-gray-400">
                No repositories connected yet.
              </p>
            </div>
          )}

          {repositories.length > 0 && filteredRepositories.length === 0 && (
            <div className="mt-10 text-center">
              <p className="text-sm text-gray-400">
                No repositories match your search.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default RepositoriesPage;
