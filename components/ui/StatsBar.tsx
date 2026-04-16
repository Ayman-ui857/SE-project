"use client";

import { Patch } from "@/types";

interface StatsBarProps {
  patches: Patch[];
}

/**
 * StatsBar — top-level summary counts shown on the dashboard.
 */
export function StatsBar({ patches }: StatsBarProps) {
  const total = patches.length;
  const pending = patches.filter((p) => p.status === "Pending").length;
  const approved = patches.filter((p) => p.status === "Approved").length;
  const applied = patches.filter((p) => p.status === "Applied").length;
  const critical = patches.filter((p) => p.severity === "Critical").length;

  const stats = [
    { label: "Total Patches", value: total, color: "text-slate-700", bg: "bg-slate-50 border-slate-200" },
    { label: "Pending", value: pending, color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200" },
    { label: "Approved", value: approved, color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
    { label: "Applied", value: applied, color: "text-green-700", bg: "bg-green-50 border-green-200" },
    { label: "Critical", value: critical, color: "text-red-700", bg: "bg-red-50 border-red-200" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className={`rounded-xl border px-4 py-3 ${s.bg}`}
        >
          <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
          <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
