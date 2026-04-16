import { System, Patch } from "@/types";
import { StatusBadge } from "./Badges";
import Link from "next/link";

interface SystemCardProps {
  system: System;
  patches: Patch[];
}

/**
 * SystemCard — displays a system overview with patch counts per status.
 */
export function SystemCard({ system, patches }: SystemCardProps) {
  const pending = patches.filter((p) => p.status === "Pending").length;
  const approved = patches.filter((p) => p.status === "Approved").length;
  const applied = patches.filter((p) => p.status === "Applied").length;
  const critical = patches.filter((p) => p.severity === "Critical").length;

  const latestPatch = patches.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )[0];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* System name & OS */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-slate-800 text-base">{system.name}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{system.description}</p>
        </div>
        {critical > 0 && (
          <span className="flex-shrink-0 ml-2 bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full border border-red-200">
            {critical} critical
          </span>
        )}
      </div>

      {/* System meta */}
      <div className="flex gap-3 text-xs text-slate-500 mb-4">
        <span className="font-mono bg-slate-50 px-2 py-0.5 rounded">{system.ip}</span>
        <span>{system.os}</span>
      </div>

      {/* Patch counts */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-yellow-50 rounded-lg p-2 text-center border border-yellow-100">
          <div className="text-lg font-bold text-yellow-700">{pending}</div>
          <div className="text-xs text-yellow-600">Pending</div>
        </div>
        <div className="bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
          <div className="text-lg font-bold text-blue-700">{approved}</div>
          <div className="text-xs text-blue-600">Approved</div>
        </div>
        <div className="bg-green-50 rounded-lg p-2 text-center border border-green-100">
          <div className="text-lg font-bold text-green-700">{applied}</div>
          <div className="text-xs text-green-600">Applied</div>
        </div>
      </div>

      {/* Latest patch status */}
      {latestPatch && (
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-xs text-slate-500 truncate max-w-[60%]">
            Latest: {latestPatch.title}
          </span>
          <StatusBadge status={latestPatch.status} />
        </div>
      )}

      {patches.length === 0 && (
        <div className="text-xs text-slate-400 text-center py-2">
          No patches recorded
        </div>
      )}
    </div>
  );
}
