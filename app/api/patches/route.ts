import { NextRequest, NextResponse } from "next/server";
import { patches, auditLogs, generateId } from "@/lib/store";
import { Patch, AuditLog } from "@/types";

// GET /api/patches — returns all patches
export async function GET() {
  return NextResponse.json(patches);
}

// POST /api/patches — creates a new patch
export async function POST(req: NextRequest) {
  const body = await req.json();

  const newPatch: Patch = {
    id: generateId("patch"),
    systemId: body.systemId,
    title: body.title,
    description: body.description,
    severity: body.severity,
    status: "Pending",
    cveId: body.cveId || undefined,
    version: body.version,
    createdAt: new Date().toISOString(),
  };

  patches.push(newPatch);

  // Create audit log entry
  const log: AuditLog = {
    id: generateId("log"),
    patchId: newPatch.id,
    patchTitle: newPatch.title,
    systemId: newPatch.systemId,
    action: "Created",
    performedBy: body.performedBy || "Unknown",
    role: body.role || "Viewer",
    timestamp: new Date().toISOString(),
    notes: body.notes,
  };
  auditLogs.unshift(log);

  return NextResponse.json(newPatch, { status: 201 });
}
