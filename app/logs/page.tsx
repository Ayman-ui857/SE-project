"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { AuditLog } from "@/types";
import { formatDate, timeAgo } from "@/lib/utils";

const actionColors: Record<string, string> = {
  Created: "bg-slate-100 text-slate-600 border-slate-200",
  Approved: "bg-blue-100 text-blue-700 border-blue-200",
  Applied: "bg-green-100 text-green-700 border-green-200",
  Rejected: "bg-red-100 text-red-700 border-red-200",
};

const roleColors: Record<string, string> = {
  Admin: "text-purple-700 bg-purple-50 border-purple-200",
  Operator: "text-blue-700 bg-blue-50 border-blue-200",
  Viewer: "text-slate-600 bg-slate-50 border-slate-200",
};

/**
 * LogsPage — displays the full audit trail for all patch actions.
 */
export default function LogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("All");

  const fetchLogs = useCallback(async () => {
    const res = await fetch("/api/logs");
    setLogs(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchLogs(); }, [fetchLogs]);

  const actions = ["All", "Created", "Approved", "Applied"];

  const filtered = filter === "All" ? logs : logs.filter((l) => l.action === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-400 text-sm animate-pulse">Loading audit logs...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Audit Logs</h1>
          <p className="text-sm text-slate-500 mt-1">
            Complete activity trail — {logs.length} events recorded
          </p>
        </div>
        <button
          onClick={fetchLogs}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
        >
          ↻ Refresh
        </button>
      </div>

      {/* Action filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-slate-500 font-medium">Filter by action:</span>
        {actions.map((a) => (
          <button
            key={a}
            onClick={() => setFilter(a)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
              filter === a
                ? a === "All"
                  ? "bg-slate-700 text-white border-slate-700"
                  : actionColors[a] + " font-bold border"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            }`}
          >
            {a}
          </button>
        ))}
        <span className="ml-auto text-xs text-slate-400">{filtered.length} entries</span>
      </div>

      {/* Log entries */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <div className="text-4xl mb-3">📋</div>
          <p className="text-sm">No log entries found.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((log) => (
            <div
              key={log.id}
              className="bg-white rounded-xl border border-slate-200 px-5 py-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  {/* Action badge */}
                  <span className={`flex-shrink-0 mt-0.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${actionColors[log.action] || actionColors.Created}`}>
                    {log.action}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Link
                        href={`/patches/${log.patchId}`}
                        className="font-semibold text-slate-800 hover:text-blue-600 text-sm truncate"
                      >
                        {log.patchTitle}
                      </Link>
                    </div>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-slate-500">
                        by{" "}
                        <span className={`font-medium px-1.5 py-0.5 rounded border text-xs ${roleColors[log.role] || roleColors.Viewer}`}>
                          {log.performedBy}
                        </span>
                      </span>
                      {log.notes && (
                        <span className="text-xs text-slate-400 italic">"{log.notes}"</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Timestamp */}
                <div className="flex-shrink-0 text-right">
                  <div className="text-xs text-slate-400">{timeAgo(log.timestamp)}</div>
                  <div className="text-xs text-slate-300 mt-0.5 hidden sm:block">{formatDate(log.timestamp)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
