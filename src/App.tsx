
import { useState } from "react";

import {
  FolderGit2,
  ScanSearch,
  Bug,
  GitPullRequest,
} from "lucide-react";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import MetricCard from "./components/ui/MetricCard";

import CodeQualityChart from "./features/dashboard/CodeQualityChart";
import FindingCard from "./features/dashboard/FindingCard";
import {
  metrics,
  recentFindings,
} from "./features/dashboard/dashboardData";

import RepositoriesPage from "./features/repositories/pages/RepositoriesPage";
import ScansPage from "./features/scans/pages/ScansPage";
import FindingsPage from "./features/findings/pages/FindingsPage";
import { findings } from "./features/findings/findingData";
import PullRequestsPage from "./features/pull-requests/pages/PullRequestsPage";
import InvestigationPage from "./features/investigations/pages/InvestigationPage";

import type { Page } from "./types/navigation";
import ApiStatus from "./components/ui/ApiStatus";

const iconMap = {
  FolderGit2,
  ScanSearch,
  Bug,
  GitPullRequest,
};

function App() {
  const [activePage, setActivePage] = useState<Page>("overview");
  const [selectedFindingId, setSelectedFindingId] = useState<string | null>(
    null,
  );

  const selectedFinding = findings.find(
    (finding) => finding.id === selectedFindingId,
  );

  const handleNavigate = (page: Page) => {
    setSelectedFindingId(null);
    setActivePage(page);
  };

  return (
    <div className="flex min-h-screen bg-[#0D0F14] text-white">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="min-w-0 flex-1">
        <Header activePage={activePage} />

        <div className="flex justify-end px-4 pt-3 sm:px-6 xl:px-8">
          <ApiStatus />
        </div>

        <div className="p-4 sm:p-6 xl:p-8">
          {selectedFinding ? (
            <InvestigationPage
              finding={selectedFinding}
              onBack={() => setSelectedFindingId(null)}
            />
          ) : (
            <>
              {activePage === "overview" && (
                <>
                  <div>
                    <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                      Welcome back, Simmran
                    </h1>

                    <p className="mt-2 text-sm text-gray-400">
                      Here's what's happening across your repositories.
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {metrics.map((metric) => {
                      const Icon =
                        iconMap[metric.iconName as keyof typeof iconMap];

                      return (
                        <MetricCard
                          key={metric.title}
                          title={metric.title}
                          value={metric.value}
                          description={metric.description}
                          icon={Icon}
                          iconColor={metric.iconColor}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <CodeQualityChart />

                    <div className="rounded-xl border border-white/5 bg-[#151821] p-5">
                      <h2 className="text-base font-semibold text-white">
                        Recent activity
                      </h2>

                      <p className="mt-1 text-xs text-gray-500">
                        Latest updates across your repositories
                      </p>

                      <div className="mt-8 flex flex-col items-center justify-center py-8 text-center">
                        <p className="text-sm text-gray-400">
                          No recent activity
                        </p>

                        <p className="mt-1 text-xs text-gray-600">
                          Activity will appear here as investigations run.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-white/5 bg-[#151821] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-base font-semibold text-white">
                          Recent findings
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                          Functional issues identified across your repositories
                        </p>
                      </div>

                      <button
                        onClick={() => handleNavigate("findings")}
                        className="text-xs font-medium text-indigo-400 hover:text-indigo-300"
                      >
                        View all
                      </button>
                    </div>

                    <div className="mt-4">
                      {recentFindings.map((finding) => (
                        <FindingCard
                          key={finding.id}
                          {...finding}
                          onView={setSelectedFindingId}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activePage === "repositories" && <RepositoriesPage />}

              {activePage === "scans" && <ScansPage />}

              {activePage === "findings" && (
                <FindingsPage
                  onInvestigate={setSelectedFindingId}
                />
              )}

              {activePage === "pull-requests" && <PullRequestsPage />}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
