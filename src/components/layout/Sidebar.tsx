
import type { Page } from "../../types/navigation";

import {
  LayoutDashboard,
  GitBranch,
  ScanSearch,
  Bug,
  GitPullRequest,
  Settings,
  ChevronDown,
  Search,
} from "lucide-react";

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const navigationItems: {
  label: string;
  icon: typeof LayoutDashboard;
  page: Page;
}[] = [
  { label: "Overview", icon: LayoutDashboard, page: "overview" },
  { label: "Repositories", icon: GitBranch, page: "repositories" },
  { label: "Scans", icon: ScanSearch, page: "scans" },
  { label: "Findings", icon: Bug, page: "findings" },
  { label: "Pull Requests", icon: GitPullRequest, page: "pull-requests" },
];

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-white/5 bg-[#111318] px-4 py-5 md:flex">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500">
          <ScanSearch size={20} className="text-white" />
        </div>

        <div>
          <h1 className="text-sm font-semibold text-white">
            AI Code Detective
          </h1>
          <p className="text-xs text-gray-500">Developer workspace</p>
        </div>
      </div>

      <button className="mb-8 flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-3 py-3 text-sm text-gray-300 hover:bg-white/[0.06]">
        <span>My Workspace</span>
        <ChevronDown size={16} className="text-gray-500" />
      </button>

      <button className="mb-6 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-white/[0.04]">
        <Search size={17} />
        <span>Search</span>
        <span className="ml-auto text-xs">⌘ K</span>
      </button>

      <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
        Workspace
      </p>

      <nav className="flex flex-col gap-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.page;

          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-indigo-500/10 text-indigo-400"
                  : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <button className="mb-4 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 hover:bg-white/[0.04] hover:text-white">
          <Settings size={18} />
          Settings
        </button>

        <div className="flex items-center gap-3 border-t border-white/5 pt-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-300">
            SA
          </div>

          <div>
            <p className="text-sm font-medium text-white">Developer</p>
            <p className="text-xs text-gray-500">Workspace member</p>
          </div>

          <ChevronDown size={16} className="ml-auto text-gray-500" />
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
