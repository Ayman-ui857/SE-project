"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Patch, System } from "@/types";
import { useApp } from "./providers";
import { SystemCard } from "@/components/ui/SystemCard";
import { StatsBar } from "@/components/ui/StatsBar";
import { AddPatchModal } from "@/components/ui/AddPatchModal";
import { SeverityBadge, StatusBadge } from "@/components/ui/Badges";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const { currentRole, currentUser } = useApp();
  const [systems, setSystems] = useState<System[]>([]);
  const [patches, setPatches] = useState<Patch[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const [sysRes, patchRes] = await Promise.all([
      fetch("/api/systems"),
      fetch("/api/patches"),
    ]);
    setSystems(await sysRes.json());
    setPatches(await patchRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const patchesForSystem = (systemId: string) =>
    patches.filter((p) => p.systemId === systemId);

  const recentPatches = [...patches]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const criticalPatches = patches.filter(
    (p) => p.severity === "Critical" && p.status !== "Applied"
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-400 text-sm animate-pulse">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            Security patch management overview &mdash;{" "}
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
        >
          <span>＋</span> Add Patch
        </button>
      </div>

      {criticalPatches.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <span className="text-red-500 text-xl flex-shrink-0">⚠️</span>
          <div>
            <p className="text-red-800 font-semibold text-sm">
              {criticalPatches.length} critical patch{criticalPatches.length > 1 ? "es" : ""} require immediate attention
            </p>
            <p className="text-red-600 text-xs mt-0.5">
              {criticalPatches.map((p) => p.title).join(", ")}
            </p>
          </div>
          <Link href="/patches?severity=Critical" className="ml-auto flex-shrink-0 text-xs font-semibold text-red-700 hover:text-red-800 underline">
            View →
          </Link>
        </div>
      )}

      <StatsBar patches={patches} />

      <section>
        <h2 className="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
          <span>🖥</span> Systems
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {systems.map((system) => (
            <SystemCard key={system.id} system={system} patches={patchesForSystem(system.id)} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-700 flex items-center gap-2">
            <span>🔧</span> Recent Patches
          </h2>
          <Link href="/patches" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
            View all →
          </Link>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Patch</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">System</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Severity</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentPatches.map((patch) => {
                const system = systems.find((s) => s.id === patch.systemId);
                return (
                  <tr key={patch.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <Link href={`/patches/${patch.id}`} className="font-medium text-slate-800 hover:text-blue-600">
                        {patch.title}
                      </Link>
                      {patch.cveId && (
                        <span className="ml-2 text-xs font-mono text-red-500">{patch.cveId}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-500 hidden md:table-cell">{system?.name}</td>
                    <td className="px-4 py-3"><SeverityBadge severity={patch.severity} /></td>
                    <td className="px-4 py-3"><StatusBadge status={patch.status} /></td>
                    <td className="px-4 py-3 text-slate-400 text-xs hidden lg:table-cell">{formatDate(patch.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {showAddModal && (
        <AddPatchModal
          systems={systems}
          currentUser={currentUser}
          currentRole={currentRole}
          onClose={() => setShowAddModal(false)}
          onSubmit={fetchData}
        />
      )}
    </div>
  );
}
