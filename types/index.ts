// Core types for SecurePatch Manager

export type PatchStatus = "Pending" | "Approved" | "Applied";
export type PatchSeverity = "Low" | "Medium" | "High" | "Critical";
export type UserRole = "Admin" | "Operator" | "Viewer";

export interface System {
  id: string;
  name: string;
  description: string;
  ip: string;
  os: string;
}

export interface Patch {
  id: string;
  systemId: string;
  title: string;
  description: string;
  severity: PatchSeverity;
  status: PatchStatus;
  cveId?: string;         // CVE identifier (e.g., CVE-2024-1234)
  createdAt: string;      // ISO date string
  approvedAt?: string;
  appliedAt?: string;
  approvedBy?: string;
  appliedBy?: string;
  version: string;
}

export interface AuditLog {
  id: string;
  patchId: string;
  patchTitle: string;
  systemId: string;
  action: "Created" | "Approved" | "Applied" | "Rejected";
  performedBy: string;
  role: UserRole;
  timestamp: string;      // ISO date string
  notes?: string;
}

export interface TimelineEvent {
  status: PatchStatus | "Created";
  timestamp: string;
  performedBy?: string;
  notes?: string;
}
