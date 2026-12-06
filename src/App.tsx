import { useEffect, useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import MetricCard from "./components/ui/MetricCard";
import ApiStatus from "./components/ui/ApiStatus";

import CodeQualityChart from "./features/dashboard/CodeQualityChart";
import FindingCard from "./features/dashboard/FindingCard";
import {
  mapOverviewMetrics,
  mapRecentFindings,
} from "./features/dashboard/overviewMapper";

import RepositoriesPage from "./features/repositories/pages/RepositoriesPage";
import ScansPage from "./features/scans/pages/ScansPage";
import FindingsPage from "./features/findings/pages/FindingsPage";
import { findings } from "./features/findings/findingData";
import PullRequestsPage from "./features/pull-requests/pages/PullRequestsPage";
import InvestigationPage from "./features/investigations/pages/InvestigationPage";

import type { Page } from "./types/navigation";
import { getOverview } from "./services/api";
import type { OverviewResponse } from "./services/api";

function App() {
  const [activePage, setActivePage] = useState<Page>("overview");

  const [selectedFindingId, setSelectedFindingId] = useState<string | null>(
    null,
  );

  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(true);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getOverview()
      .then((data) => {
        if (isMounted) {
          setOverview(data);
          setOverviewError(null);
        }
      })
      .catch((error: unknown) => {
        if (isMounted) {
          setOverviewError(
            error instanceof Error
              ? error.message
              : "Failed to load dashboard data.",
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setOverviewLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const metrics = overview ? mapOverviewMetrics(overview) : [];
  const recentFindings = overview ? mapRecentFindings(overview) : [];

  const selectedFinding = findings.find(
    (finding) => finding.id === selectedFindingId,
  );

  const handleNavigate = (page: Page) => {
    setSelectedFindingId(null);
    setActivePage(page);
  };

  return (
    <div className="flex min-h-screen bg-[#0D0F14] text-white">
      <Sidebar activePage={activePage} onNavigate={handleNavigate} />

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

                  {overviewLoading ? (
                    <div className="mt-8 rounded-xl border border-white/5 bg-[#151821] p-8 text-center">
                      <p className="text-sm text-gray-400">
                        Loading dashboard data...
                      </p>
                    </div>
                  ) : overviewError ? (
                    <div className="mt-8 rounded-xl border border-red-500/20 bg-[#151821] p-8 text-center">
                      <p className="text-sm font-medium text-red-400">
                        Unable to load dashboard
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {overviewError}
                      </p>

                      <button
                        onClick={() => window.location.reload()}
                        className="mt-4 rounded-lg bg-indigo-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
                      >
                        Retry
                      </button>
                    </div>
                  ) : overview ? (
                    <>
                      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {metrics.map((metric) => (
                          <MetricCard
                            key={metric.title}
                            title={metric.title}
                            value={metric.value}
                            description={metric.description}
                            icon={metric.icon}
                            iconColor={metric.iconColor}
                          />
                        ))}
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
                        <CodeQualityChart health={overview.repository_health} />

                        <div className="rounded-xl border border-white/5 bg-[#151821] p-5">
                          <h2 className="text-base font-semibold text-white">
                            Recent activity
                          </h2>

                          <p className="mt-1 text-xs text-gray-500">
                            Latest updates across your repositories
                          </p>

                          {overview.recent_activity.length === 0 ? (
                            <div className="mt-8 flex flex-col items-center justify-center py-8 text-center">
                              <p className="text-sm text-gray-400">
                                No recent activity
                              </p>

                              <p className="mt-1 text-xs text-gray-600">
                                Activity will appear here as investigations
                                run.
                              </p>
                            </div>
                          ) : (
                            <div className="mt-4 space-y-4">
                              {overview.recent_activity.map((activity) => (
                                <div
                                  key={activity.id}
                                  className="border-b border-white/5 pb-4 last:border-0"
                                >
                                  <p className="text-sm text-gray-300">
                                    {activity.description}
                                  </p>

                                  <p className="mt-1 text-xs text-gray-500">
                                    {activity.repository} ·{" "}
                                    {new Date(
                                      activity.occurred_at,
                                    ).toLocaleString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-6 rounded-xl border border-white/5 bg-[#151821] p-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <h2 className="text-base font-semibold text-white">
                              Recent findings
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                              Functional issues identified across your
                              repositories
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
                          {recentFindings.length === 0 ? (
                            <div className="py-8 text-center">
                              <p className="text-sm text-gray-400">
                                No recent findings
                              </p>

                              <p className="mt-1 text-xs text-gray-600">
                                Findings will appear here when bugs are
                                detected.
                              </p>
                            </div>
                          ) : (
                            recentFindings.map((finding) => (
                              <FindingCard
                                key={finding.id}
                                {...finding}
                                onView={setSelectedFindingId}
                              />
                            ))
                          )}
                        </div>
                      </div>
                    </>
                  ) : null}
                </>
              )}

              {activePage === "repositories" && <RepositoriesPage />}

              {activePage === "scans" && <ScansPage />}

              {activePage === "findings" && (
                <FindingsPage onInvestigate={setSelectedFindingId} />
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
