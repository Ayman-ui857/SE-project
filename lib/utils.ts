// Utility functions used across the app

import { PatchSeverity, PatchStatus } from "@/types";

/** Returns Tailwind classes for a given severity badge */
export function severityClasses(severity: PatchSeverity): string {
  const map: Record<PatchSeverity, string> = {
    Low: "bg-slate-100 text-slate-700 border border-slate-300",
    Medium: "bg-amber-100 text-amber-700 border border-amber-300",
    High: "bg-orange-100 text-orange-700 border border-orange-300",
    Critical: "bg-red-100 text-red-700 border border-red-300",
  };
  return map[severity];
}

/** Returns Tailwind classes for a given status badge */
export function statusClasses(status: PatchStatus): string {
  const map: Record<PatchStatus, string> = {
    Pending: "bg-yellow-100 text-yellow-800 border border-yellow-300",
    Approved: "bg-blue-100 text-blue-800 border border-blue-300",
    Applied: "bg-green-100 text-green-800 border border-green-300",
  };
  return map[status];
}

/** Returns a dot color class for status indicators */
export function statusDotClass(status: PatchStatus): string {
  const map: Record<PatchStatus, string> = {
    Pending: "bg-yellow-400",
    Approved: "bg-blue-500",
    Applied: "bg-green-500",
  };
  return map[status];
}

/** Returns a hex color for severity (used in charts / borders) */
export function severityColor(severity: PatchSeverity): string {
  const map: Record<PatchSeverity, string> = {
    Low: "#64748b",
    Medium: "#f59e0b",
    High: "#f97316",
    Critical: "#ef4444",
  };
  return map[severity];
}

/** Formats an ISO date string to a readable format */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Returns relative time string like "2 hours ago" */
export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}
