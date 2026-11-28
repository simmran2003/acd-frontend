
import { useState } from "react";
import { Plus, ScanSearch, CheckCircle2, XCircle, Clock } from "lucide-react";

import ScanCard from "../components/ScanCard";
import { scans } from "../scanData";

function ScansPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Running", "Completed", "Failed", "Queued"];

  const filteredScans =
    selectedFilter === "All"
      ? scans
      : scans.filter((scan) => scan.status === selectedFilter);

  const summary = [
    { label: "Total scans", value: scans.length, icon: ScanSearch, color: "text-indigo-400" },
    { label: "Running", value: scans.filter((s) => s.status === "Running").length, icon: Clock, color: "text-blue-400" },
    { label: "Completed", value: scans.filter((s) => s.status === "Completed").length, icon: CheckCircle2, color: "text-emerald-400" },
    { label: "Failed", value: scans.filter((s) => s.status === "Failed").length, icon: XCircle, color: "text-red-400" },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-white">Scans</h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor repository investigations and their results.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400">
          <Plus size={17} />
          New scan
        </button>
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

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-white">Scan history</h2>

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

      {filteredScans.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredScans.map((scan) => (
            <ScanCard key={scan.id} scan={scan} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/5 bg-[#151821] p-10 text-center">
          <p className="text-sm text-gray-400">No scans match this filter.</p>
        </div>
      )}
    </div>
  );
}

export default ScansPage;
