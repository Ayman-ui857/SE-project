// In-memory data store for SecurePatch Manager
// Acts as the "database" for this demo application

import { System, Patch, AuditLog } from "@/types";

// ─── Systems ────────────────────────────────────────────────────────────────

export const systems: System[] = [
  {
    id: "sys-001",
    name: "Database Server",
    description: "Primary PostgreSQL cluster for mission-critical data",
    ip: "10.0.1.10",
    os: "RHEL 8.7",
  },
  {
    id: "sys-002",
    name: "Web Server",
    description: "Nginx reverse proxy and static asset server",
    ip: "10.0.1.20",
    os: "Ubuntu 22.04 LTS",
  },
  {
    id: "sys-003",
    name: "Auth Server",
    description: "Keycloak identity and access management",
    ip: "10.0.1.30",
    os: "CentOS Stream 9",
  },
  {
    id: "sys-004",
    name: "API Gateway",
    description: "Kong API Gateway for service mesh",
    ip: "10.0.1.40",
    os: "Ubuntu 22.04 LTS",
  },
  {
    id: "sys-005",
    name: "File Storage",
    description: "MinIO object storage for documents",
    ip: "10.0.1.50",
    os: "RHEL 8.7",
  },
];

// ─── Patches ─────────────────────────────────────────────────────────────────

export const patches: Patch[] = [
  {
    id: "patch-001",
    systemId: "sys-001",
    title: "PostgreSQL Remote Code Execution Fix",
    description:
      "Patches a critical RCE vulnerability in pg_catalog that allows unauthenticated attackers to execute arbitrary code via malformed SQL queries.",
    severity: "Critical",
    status: "Pending",
    cveId: "CVE-2024-0001",
    createdAt: "2025-01-10T08:00:00Z",
    version: "15.5-1",
  },
  {
    id: "patch-002",
    systemId: "sys-002",
    title: "Nginx HTTP/2 Buffer Overflow",
    description:
      "Fixes a buffer overflow in the HTTP/2 HPACK decoder that could allow denial of service attacks.",
    severity: "High",
    status: "Approved",
    cveId: "CVE-2024-0002",
    createdAt: "2025-01-08T10:30:00Z",
    approvedAt: "2025-01-09T14:00:00Z",
    approvedBy: "Alice (Admin)",
    version: "1.25.4-2",
  },
  {
    id: "patch-003",
    systemId: "sys-003",
    title: "Keycloak Session Fixation Patch",
    description:
      "Resolves a session fixation vulnerability in the OIDC flow allowing attackers to hijack authenticated sessions.",
    severity: "Critical",
    status: "Applied",
    cveId: "CVE-2024-0003",
    createdAt: "2025-01-05T09:00:00Z",
    approvedAt: "2025-01-06T11:00:00Z",
    appliedAt: "2025-01-07T02:00:00Z",
    approvedBy: "Alice (Admin)",
    appliedBy: "Bob (Operator)",
    version: "23.0.6-1",
  },
  {
    id: "patch-004",
    systemId: "sys-004",
    title: "Kong Plugin SSRF Mitigation",
    description:
      "Mitigates a Server-Side Request Forgery vulnerability in the request-transformer plugin.",
    severity: "Medium",
    status: "Pending",
    cveId: "CVE-2024-0004",
    createdAt: "2025-01-11T12:00:00Z",
    version: "3.5.0-3",
  },
  {
    id: "patch-005",
    systemId: "sys-005",
    title: "MinIO Privilege Escalation Fix",
    description:
      "Addresses privilege escalation via misconfigured bucket policies allowing non-admin users to grant bucket access.",
    severity: "High",
    status: "Approved",
    cveId: "CVE-2024-0005",
    createdAt: "2025-01-09T15:00:00Z",
    approvedAt: "2025-01-10T09:30:00Z",
    approvedBy: "Alice (Admin)",
    version: "RELEASE.2024-01-10",
  },
  {
    id: "patch-006",
    systemId: "sys-001",
    title: "OpenSSL TLS Certificate Validation",
    description:
      "Updates OpenSSL to fix improper certificate chain validation that could allow MITM attacks.",
    severity: "High",
    status: "Applied",
    cveId: "CVE-2024-0006",
    createdAt: "2024-12-28T08:00:00Z",
    approvedAt: "2024-12-29T10:00:00Z",
    appliedAt: "2024-12-30T03:00:00Z",
    approvedBy: "Alice (Admin)",
    appliedBy: "Bob (Operator)",
    version: "3.1.4-1",
  },
  {
    id: "patch-007",
    systemId: "sys-002",
    title: "ModSecurity WAF Rule Update",
    description:
      "Updates WAF rules to detect new SQL injection and XSS patterns discovered in the wild.",
    severity: "Low",
    status: "Pending",
    createdAt: "2025-01-12T07:00:00Z",
    version: "3.0.10-1",
  },
];

// ─── Audit Logs ───────────────────────────────────────────────────────────────

export const auditLogs: AuditLog[] = [
  {
    id: "log-001",
    patchId: "patch-003",
    patchTitle: "Keycloak Session Fixation Patch",
    systemId: "sys-003",
    action: "Created",
    performedBy: "Charlie (Viewer)",
    role: "Viewer",
    timestamp: "2025-01-05T09:00:00Z",
    notes: "Patch submitted after security scan",
  },
  {
    id: "log-002",
    patchId: "patch-003",
    patchTitle: "Keycloak Session Fixation Patch",
    systemId: "sys-003",
    action: "Approved",
    performedBy: "Alice (Admin)",
    role: "Admin",
    timestamp: "2025-01-06T11:00:00Z",
    notes: "Reviewed CVE report and vendor advisory",
  },
  {
    id: "log-003",
    patchId: "patch-003",
    patchTitle: "Keycloak Session Fixation Patch",
    systemId: "sys-003",
    action: "Applied",
    performedBy: "Bob (Operator)",
    role: "Operator",
    timestamp: "2025-01-07T02:00:00Z",
    notes: "Applied during maintenance window",
  },
  {
    id: "log-004",
    patchId: "patch-006",
    patchTitle: "OpenSSL TLS Certificate Validation",
    systemId: "sys-001",
    action: "Created",
    performedBy: "Charlie (Viewer)",
    role: "Viewer",
    timestamp: "2024-12-28T08:00:00Z",
  },
  {
    id: "log-005",
    patchId: "patch-006",
    patchTitle: "OpenSSL TLS Certificate Validation",
    systemId: "sys-001",
    action: "Approved",
    performedBy: "Alice (Admin)",
    role: "Admin",
    timestamp: "2024-12-29T10:00:00Z",
    notes: "Fast-tracked due to active exploitation in wild",
  },
  {
    id: "log-006",
    patchId: "patch-006",
    patchTitle: "OpenSSL TLS Certificate Validation",
    systemId: "sys-001",
    action: "Applied",
    performedBy: "Bob (Operator)",
    role: "Operator",
    timestamp: "2024-12-30T03:00:00Z",
  },
  {
    id: "log-007",
    patchId: "patch-002",
    patchTitle: "Nginx HTTP/2 Buffer Overflow",
    systemId: "sys-002",
    action: "Created",
    performedBy: "Charlie (Viewer)",
    role: "Viewer",
    timestamp: "2025-01-08T10:30:00Z",
  },
  {
    id: "log-008",
    patchId: "patch-002",
    patchTitle: "Nginx HTTP/2 Buffer Overflow",
    systemId: "sys-002",
    action: "Approved",
    performedBy: "Alice (Admin)",
    role: "Admin",
    timestamp: "2025-01-09T14:00:00Z",
  },
  {
    id: "log-009",
    patchId: "patch-005",
    patchTitle: "MinIO Privilege Escalation Fix",
    systemId: "sys-005",
    action: "Created",
    performedBy: "Charlie (Viewer)",
    role: "Viewer",
    timestamp: "2025-01-09T15:00:00Z",
  },
  {
    id: "log-010",
    patchId: "patch-005",
    patchTitle: "MinIO Privilege Escalation Fix",
    systemId: "sys-005",
    action: "Approved",
    performedBy: "Alice (Admin)",
    role: "Admin",
    timestamp: "2025-01-10T09:30:00Z",
  },
];

// ─── Helper: generate unique IDs ─────────────────────────────────────────────

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
