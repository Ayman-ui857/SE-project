"use client";

import { PatchSeverity, PatchStatus } from "@/types";

interface FilterBarProps {
  statusFilter: PatchStatus | "All";
  severityFilter: PatchSeverity | "All";
  onStatusChange: (v: PatchStatus | "All") => void;
  onSeverityChange: (v: PatchSeverity | "All") => void;
  searchQuery: string;
  onSearchChange: (v: string) => void;
}

const statuses: (PatchStatus | "All")[] = ["All", "Pending", "Approved", "Applied"];
const severities: (PatchSeverity | "All")[] = ["All", "Critical", "High", "Medium", "Low"];

/**
 * FilterBar — search + filter controls for the patches list.
 */
export function FilterBar({
  statusFilter,
  severityFilter,
  onStatusChange,
  onSeverityChange,
  searchQuery,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search patches or CVE IDs..."
          className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Status filter */}
      <div className="flex items-center gap-1 flex-wrap">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => onStatusChange(s)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
              statusFilter === s
                ? s === "Pending"
                  ? "bg-yellow-500 text-white border-yellow-500"
                  : s === "Approved"
                  ? "bg-blue-600 text-white border-blue-600"
                  : s === "Applied"
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-slate-700 text-white border-slate-700"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Severity filter */}
      <div className="flex items-center gap-1 flex-wrap">
        {severities.map((s) => (
          <button
            key={s}
            onClick={() => onSeverityChange(s)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
              severityFilter === s
                ? s === "Critical"
                  ? "bg-red-600 text-white border-red-600"
                  : s === "High"
                  ? "bg-orange-500 text-white border-orange-500"
                  : s === "Medium"
                  ? "bg-amber-500 text-white border-amber-500"
                  : s === "Low"
                  ? "bg-slate-500 text-white border-slate-500"
                  : "bg-slate-700 text-white border-slate-700"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
