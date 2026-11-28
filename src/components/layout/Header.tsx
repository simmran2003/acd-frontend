
import { Bell, Search, ChevronRight } from "lucide-react";
import type { Page } from "../../types/navigation";

interface HeaderProps {
  activePage: Page;
}

const pageTitles: Record<Page, string> = {
  overview: "Overview",
  repositories: "Repositories",
  scans: "Scans",
  findings: "Findings",
  "pull-requests": "Pull Requests",
};

function Header({ activePage }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/5 bg-[#111318] px-8">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-gray-500">Workspace</span>
        <ChevronRight size={15} className="text-gray-600" />
        <span className="font-medium text-white">
          {pageTitles[activePage]}
        </span>
      </div>

      <div className="flex items-center gap-5">
        <button className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-sm text-gray-500 hover:bg-white/[0.06]">
          <Search size={15} />
          <span>Search</span>
          <span className="ml-4 text-xs">⌘ K</span>
        </button>

        <button className="relative text-gray-400 transition-colors hover:text-white">
          <Bell size={19} />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-[#111318]" />
        </button>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-300">
          SA
        </div>
      </div>
    </header>
  );
}

export default Header;
