"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Patch, System, PatchStatus, PatchSeverity } from "@/types";
import { useApp } from "../providers";
import { PatchCard } from "@/components/ui/PatchCard";
import { FilterBar } from "@/components/ui/FilterBar";
import { AddPatchModal } from "@/components/ui/AddPatchModal";

function PatchesContent() {
  const { currentRole, currentUser } = useApp();
  const searchParams = useSearchParams();

  const [patches, setPatches] = useState<Patch[]>([]);
  const [systems, setSystems] = useState<System[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState("");

  // Filters — pre-populate from URL query params
  const [statusFilter, setStatusFilter] = useState<PatchStatus | "All">(
    (searchParams.get("status") as PatchStatus) || "All"
  );
  const [severityFilter, setSeverityFilter] = useState<PatchSeverity | "All">(
    (searchParams.get("severity") as PatchSeverity) || "All"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = useCallback(async () => {
    const [pRes, sRes] = await Promise.all([
      fetch("/api/patches"),
      fetch("/api/systems"),
    ]);
    setPatches(await pRes.json());
    setSystems(await sRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Approve a patch (Admin only)
  const handleApprove = async (patchId: string) => {
    const res = await fetch(`/api/patches/${patchId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "Approved",
        performedBy: currentUser,
        role: currentRole,
        notes: "Approved via dashboard",
      }),
    });
    if (res.ok) {
      setActionMsg("✅ Patch approved successfully");
      fetchData();
    } else {
      const err = await res.json();
      setActionMsg(`❌ ${err.error}`);
    }
    setTimeout(() => setActionMsg(""), 3000);
  };

  // Apply a patch (Operator only)
  const handleApply = async (patchId: string) => {
    const res = await fetch(`/api/patches/${patchId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "Applied",
        performedBy: currentUser,
        role: currentRole,
        notes: "Applied via dashboard",
      }),
    });
    if (res.ok) {
      setActionMsg("✅ Patch applied successfully");
      fetchData();
    } else {
      const err = await res.json();
      setActionMsg(`❌ ${err.error}`);
    }
    setTimeout(() => setActionMsg(""), 3000);
  };

  // Apply all active filters
  const filtered = patches.filter((p) => {
    if (statusFilter !== "All" && p.status !== statusFilter) return false;
    if (severityFilter !== "All" && p.severity !== severityFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (
        !p.title.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !(p.cveId?.toLowerCase().includes(q))
      )
        return false;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-400 text-sm animate-pulse">Loading patches...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Patches</h1>
          <p className="text-sm text-slate-500 mt-1">
            {filtered.length} of {patches.length} patches
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
        >
          <span>＋</span> Add Patch
        </button>
      </div>

      {/* Action feedback */}
      {actionMsg && (
        <div className={`rounded-xl px-4 py-3 text-sm font-medium ${actionMsg.startsWith("✅") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
          {actionMsg}
        </div>
      )}

      {/* Filters */}
      <FilterBar
        statusFilter={statusFilter}
        severityFilter={severityFilter}
        onStatusChange={setStatusFilter}
        onSeverityChange={setSeverityFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Role hint */}
      <div className="text-xs text-slate-400 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
        {currentRole === "Admin" && "🛡️ As Admin, you can approve Pending patches."}
        {currentRole === "Operator" && "⚙️ As Operator, you can apply Approved patches."}
        {currentRole === "Viewer" && "👁️ As Viewer, you can view patches but cannot take actions. Switch role to Admin or Operator."}
      </div>

      {/* Patches grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-sm">No patches match your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((patch) => (
            <PatchCard
              key={patch.id}
              patch={patch}
              system={systems.find((s) => s.id === patch.systemId)}
              currentRole={currentRole}
              onApprove={handleApprove}
              onApply={handleApply}
            />
          ))}
        </div>
      )}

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

export default function PatchesPage() {
  return (
    <Suspense fallback={<div className="text-slate-400 text-sm p-8">Loading...</div>}>
      <PatchesContent />
    </Suspense>
  );
}
