"use client";

import { Patch, System, UserRole } from "@/types";
import { StatusBadge, SeverityBadge } from "./Badges";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

interface PatchCardProps {
  patch: Patch;
  system?: System;
  currentRole: UserRole;
  onApprove?: (patchId: string) => void;
  onApply?: (patchId: string) => void;
}

/**
 * PatchCard — displays a single patch with its metadata.
 * Action buttons are shown based on the current user role.
 */
export function PatchCard({
  patch,
  system,
  currentRole,
  onApprove,
  onApply,
}: PatchCardProps) {
  const isCritical = patch.severity === "Critical";

  return (
    <div
      className={`bg-white rounded-xl border p-5 shadow-sm hover:shadow-md transition-shadow ${
        isCritical ? "border-red-300 ring-1 ring-red-200" : "border-slate-200"
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <StatusBadge status={patch.status} />
            <SeverityBadge severity={patch.severity} />
          </div>
          <h3 className="font-semibold text-slate-800 leading-snug mt-1.5">
            {patch.title}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-500 line-clamp-2 mb-3">
        {patch.description}
      </p>

      {/* Meta */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 mb-4">
        {system && (
          <span className="flex items-center gap-1">
            <span className="text-slate-400">🖥</span>
            {system.name}
          </span>
        )}
        {patch.cveId && (
          <span className="flex items-center gap-1 font-mono text-red-600">
            {patch.cveId}
          </span>
        )}
        <span className="flex items-center gap-1">
          <span className="text-slate-400">📅</span>
          {formatDate(patch.createdAt)}
        </span>
        <span className="flex items-center gap-1">
          <span className="text-slate-400">🏷</span>
          v{patch.version}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <Link
          href={`/patches/${patch.id}`}
          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
        >
          View timeline →
        </Link>

        <div className="flex gap-2">
          {/* Admin can approve Pending patches */}
          {patch.status === "Pending" && currentRole === "Admin" && onApprove && (
            <button
              onClick={() => onApprove(patch.id)}
              className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Approve
            </button>
          )}

          {/* Operator can apply Approved patches */}
          {patch.status === "Approved" && currentRole === "Operator" && onApply && (
            <button
              onClick={() => onApply(patch.id)}
              className="px-3 py-1.5 text-xs font-semibold bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Apply
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
