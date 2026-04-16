"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Patch, System, AuditLog } from "@/types";
import { useApp } from "../../providers";
import { StatusBadge, SeverityBadge } from "@/components/ui/Badges";
import { formatDate } from "@/lib/utils";

/**
 * PatchDetailPage — shows full patch info plus a visual timeline of events.
 */
export default function PatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { currentRole, currentUser } = useApp();

  const [patch, setPatch] = useState<Patch | null>(null);
  const [system, setSystem] = useState<System | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState("");

  const fetchData = useCallback(async () => {
    const [pRes, sRes, lRes] = await Promise.all([
      fetch(`/api/patches/${id}`),
      fetch("/api/systems"),
      fetch("/api/logs"),
    ]);
    if (!pRes.ok) { router.push("/patches"); return; }
    const patchData: Patch = await pRes.json();
    const systemsData: System[] = await sRes.json();
    const logsData: AuditLog[] = await lRes.json();

    setPatch(patchData);
    setSystem(systemsData.find((s) => s.id === patchData.systemId) || null);
    // Filter logs relevant to this patch
    setLogs(logsData.filter((l) => l.patchId === id));
    setLoading(false);
  }, [id, router]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleAction = async (action: "Approved" | "Applied") => {
    if (!patch) return;
    const res = await fetch(`/api/patches/${patch.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, performedBy: currentUser, role: currentRole }),
    });
    if (res.ok) {
      setActionMsg(`✅ Patch ${action.toLowerCase()} successfully`);
      fetchData();
    } else {
      const err = await res.json();
      setActionMsg(`❌ ${err.error}`);
    }
    setTimeout(() => setActionMsg(""), 3000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-400 text-sm animate-pulse">Loading patch details...</div>
      </div>
    );
  }

  if (!patch) return null;

  // Timeline steps — always show Created, conditionally show Approved / Applied
  const timelineSteps = [
    {
      label: "Created",
      timestamp: patch.createdAt,
      by: undefined,
      done: true,
      color: "bg-slate-400",
    },
    {
      label: "Approved",
      timestamp: patch.approvedAt,
      by: patch.approvedBy,
      done: !!patch.approvedAt,
      color: "bg-blue-500",
    },
    {
      label: "Applied",
      timestamp: patch.appliedAt,
      by: patch.appliedBy,
      done: !!patch.appliedAt,
      color: "bg-green-500",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Back link */}
      <Link href="/patches" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700">
        ← Back to Patches
      </Link>

      {/* Header card */}
      <div className={`bg-white rounded-2xl border shadow-sm p-6 ${patch.severity === "Critical" ? "border-red-300 ring-1 ring-red-200" : "border-slate-200"}`}>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <StatusBadge status={patch.status} />
          <SeverityBadge severity={patch.severity} />
          {patch.cveId && (
            <span className="font-mono text-xs bg-red-50 text-red-600 border border-red-200 px-2 py-1 rounded-full">
              {patch.cveId}
            </span>
          )}
        </div>

        <h1 className="text-xl font-bold text-slate-800 mb-2">{patch.title}</h1>
        <p className="text-sm text-slate-600 mb-4">{patch.description}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-xs text-slate-400 mb-0.5">System</div>
            <div className="font-medium text-slate-700">{system?.name || "—"}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-0.5">Version</div>
            <div className="font-mono text-slate-700">v{patch.version}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-0.5">OS</div>
            <div className="text-slate-700">{system?.os || "—"}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-0.5">IP</div>
            <div className="font-mono text-slate-700">{system?.ip || "—"}</div>
          </div>
        </div>

        {/* Action buttons */}
        {actionMsg && (
          <div className={`mt-4 rounded-lg px-4 py-2 text-sm font-medium ${actionMsg.startsWith("✅") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
            {actionMsg}
          </div>
        )}
        <div className="flex gap-3 mt-4 pt-4 border-t border-slate-100">
          {patch.status === "Pending" && currentRole === "Admin" && (
            <button
              onClick={() => handleAction("Approved")}
              className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Approve Patch
            </button>
          )}
          {patch.status === "Approved" && currentRole === "Operator" && (
            <button
              onClick={() => handleAction("Applied")}
              className="px-4 py-2 text-sm font-semibold bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Apply Patch
            </button>
          )}
          {patch.status === "Applied" && (
            <span className="text-sm text-green-600 font-medium">✅ This patch has been fully applied.</span>
          )}
        </div>
      </div>

      {/* Timeline */}
      <section>
        <h2 className="text-base font-bold text-slate-700 mb-4">Patch Timeline</h2>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200" />

            <div className="space-y-6">
              {timelineSteps.map((step, i) => (
                <div key={i} className="flex items-start gap-4 relative">
                  {/* Dot */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${step.done ? step.color : "bg-slate-200"} shadow`}>
                    {step.done ? (
                      <span className="text-white text-xs font-bold">✓</span>
                    ) : (
                      <span className="text-slate-400 text-xs">○</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-semibold ${step.done ? "text-slate-800" : "text-slate-400"}`}>
                        {step.label}
                      </span>
                      {!step.done && (
                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Pending</span>
                      )}
                    </div>
                    {step.done && step.timestamp && (
                      <p className="text-xs text-slate-500 mt-0.5">{formatDate(step.timestamp)}</p>
                    )}
                    {step.by && (
                      <p className="text-xs text-slate-500">by {step.by}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Audit logs for this patch */}
      {logs.length > 0 && (
        <section>
          <h2 className="text-base font-bold text-slate-700 mb-4">Audit History</h2>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Action</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Performed By</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase hidden sm:table-cell">Notes</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        log.action === "Created" ? "bg-slate-100 text-slate-600" :
                        log.action === "Approved" ? "bg-blue-100 text-blue-700" :
                        log.action === "Applied" ? "bg-green-100 text-green-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{log.performedBy}</td>
                    <td className="px-4 py-3 text-slate-400 text-xs hidden sm:table-cell">{log.notes || "—"}</td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{formatDate(log.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
