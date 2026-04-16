import { NextRequest, NextResponse } from "next/server";
import { patches, auditLogs, generateId } from "@/lib/store";
import { AuditLog } from "@/types";

// PATCH /api/patches/[id] — approve or apply a patch
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const { action, performedBy, role, notes } = body;

  // Find the patch
  const patchIndex = patches.findIndex((p) => p.id === id);
  if (patchIndex === -1) {
    return NextResponse.json({ error: "Patch not found" }, { status: 404 });
  }

  const patch = patches[patchIndex];

  // Validate state transitions
  if (action === "Approved") {
    if (patch.status !== "Pending") {
      return NextResponse.json(
        { error: "Only Pending patches can be approved" },
        { status: 400 }
      );
    }
    if (role !== "Admin") {
      return NextResponse.json(
        { error: "Only Admin can approve patches" },
        { status: 403 }
      );
    }
    patch.status = "Approved";
    patch.approvedAt = new Date().toISOString();
    patch.approvedBy = performedBy;
  } else if (action === "Applied") {
    if (patch.status !== "Approved") {
      return NextResponse.json(
        { error: "Only Approved patches can be applied" },
        { status: 400 }
      );
    }
    if (role !== "Operator") {
      return NextResponse.json(
        { error: "Only Operator can apply patches" },
        { status: 403 }
      );
    }
    patch.status = "Applied";
    patch.appliedAt = new Date().toISOString();
    patch.appliedBy = performedBy;
  } else {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  // Write audit log
  const log: AuditLog = {
    id: generateId("log"),
    patchId: patch.id,
    patchTitle: patch.title,
    systemId: patch.systemId,
    action,
    performedBy,
    role,
    timestamp: new Date().toISOString(),
    notes,
  };
  auditLogs.unshift(log);

  return NextResponse.json(patch);
}

// GET /api/patches/[id] — get single patch
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const patch = patches.find((p) => p.id === id);
  if (!patch) {
    return NextResponse.json({ error: "Patch not found" }, { status: 404 });
  }
  return NextResponse.json(patch);
}
