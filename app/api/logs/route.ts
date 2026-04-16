import { NextResponse } from "next/server";
import { auditLogs } from "@/lib/store";

// GET /api/logs — returns all audit logs sorted by most recent
export async function GET() {
  const sorted = [...auditLogs].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  return NextResponse.json(sorted);
}
